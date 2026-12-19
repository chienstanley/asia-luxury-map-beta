#!/usr/bin/env python3
"""
Asia Luxury Map — Local Qwen (MLX / Ollama / LM Studio) Read-Only Data Audit Runner

Zero external dependencies (Python 3 standard library only).
NEVER modifies source data. Writes structured flags to:
  ./audit-output/flags.jsonl
  ./audit-output/audit-report.json

Usage examples:
  python3 scripts/qwen_audit.py --mode deterministic
  python3 scripts/qwen_audit.py --mode all --limit 3 --skip-urls --endpoint http://localhost:8080/v1
  python3 scripts/qwen_audit.py --mode properties --endpoint http://localhost:8080/v1
  python3 scripts/qwen_audit.py --mode guides --endpoint http://localhost:8080/v1
"""

import argparse
import concurrent.futures
import datetime
import json
import os
import re
import ssl
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path.cwd()
DATA_JS_PATH = ROOT / "public" / "data.js"
GUIDES_EN_DIR = ROOT / "public" / "seasonal" / "guides"
GUIDES_ZH_DIR = ROOT / "public" / "seasonal" / "guides-zh"
OUT_DIR = ROOT / "audit-output"
FLAGS_JSONL = OUT_DIR / "flags.jsonl"
REPORT_JSON = OUT_DIR / "audit-report.json"
PROGRESS_JSON = OUT_DIR / "progress.json"

COUNTRY_BOUNDS = {
    "Japan": (24.0, 45.6, 122.9, 146.0),
    "Thailand": (5.5, 20.5, 97.3, 105.7),
    "Indonesia": (-11.1, 6.1, 95.0, 141.1),
    "Vietnam": (8.3, 23.5, 102.1, 109.6),
    "Singapore": (1.15, 1.48, 103.6, 104.05),
    "South Korea": (33.0, 38.7, 124.5, 131.0),
    "Taiwan": (21.8, 25.4, 119.3, 122.1),
    "Malaysia": (0.8, 7.5, 99.5, 119.4),
    "Philippines": (4.5, 21.2, 116.8, 126.7),
    "Cambodia": (10.3, 14.7, 102.3, 107.7),
    "Laos": (13.9, 22.6, 100.0, 107.7),
    "Bhutan": (26.7, 28.4, 88.7, 92.2),
}

STRICT_SIMPLIFIED_RE = re.compile(
    r"[万与专业两严个丰临为举么义乐习乡书买乱亚产亲亿仅从仓仪们价众优会伟传伤伦体儿党兰关兴养写军农凤凭凯刘则刚创剂剑劝办务励劲劳势勋汇区医华协单卖卢卫厂厅历厉压厌厕参双变号叹听启员响团园围图圆圣场坏块坚坛墙层岁岛广庆应张当录总态怀战护报担拥择换据数无时术机权条来极构标树样桥检楼欢气汉汤湾湿滩灵点热营爱独环现电画疗盘礼离种积简红约级纪纯纸线组细织终经结给绝统继维绿编网罗联艺节苏荣药获蓝见观规视览觉计订认议记讲许论设访证评识词译试诗诚话该详语误说请读调谈谢贝负财责质购贵费资赏赞车转轮轻载达过运还这进远连选邮邻钟铁银错镜长门问闲间闻阁阅队阳阴际陆险随难页顶项顺须顾预领题颜风飞饭饮饰馆马验鱼鲜鸟鸡鹤盐齐龙]"
)

PROPERTY_SYSTEM_PROMPT = """You are a meticulous luxury hospitality data auditor for a bilingual (English + Taiwan Traditional Chinese zh-TW) Asia luxury hotel map.
Your job is STRICTLY READ-ONLY: flag issues for a developer to fix later. NEVER fabricate replacements if unsure.

Audit each hotel record for:
1. hotel_info: Official hotel name accuracy, rebrands/closures, wrong chain/program tags, openYear errors, privateOnsen contradictions, michelinKeys mismatch between numeric field and highlight text.
2. translation: EN vs zh-TW (Taiwan Traditional Chinese) accuracy, Mainland Chinese terminology that sounds unnatural in Taiwan, awkward literal translations, missing details, or mistranslated proper nouns.
3. language_quality: Typos, grammatical issues, unnatural phrasing, formatting glitches in either English or Traditional Chinese.
4. outdated_or_event: Outdated phrasing ("opening in 2024", superseded facts).
5. geo_or_contact: Suspicious city/region/country mismatches, obviously wrong lat/lng for the stated city, or malformed/mismatched website domain.

CRITICAL ANTI-HALLUCINATION RULES:
- Do NOT guess exact GPS coordinates or unverified URLs from memory. If coordinates, URL, award count, or closure status looks suspicious, flag it with "needsWebVerification": true.
- Only report genuine issues. Do NOT nitpick fine copy. If a record has no issues, output nothing for it.
- Return ONLY a valid JSON object matching this exact schema (no markdown fences, no commentary):
{
  "flags": [
    {
      "propertyId": 1,
      "hotelName": "Aman Tokyo",
      "file": "public/data.js",
      "field": "highlightZh",
      "category": "translation | language_quality | outdated_or_event | geo_or_contact | hotel_info | en_zh_mismatch",
      "severity": "high | medium | low",
      "needsWebVerification": false,
      "currentValue": "short snippet of current value",
      "issue": "clear, specific description of the problem",
      "suggestedAction": "specific fix or what to verify"
    }
  ]
}"""

GUIDE_SYSTEM_PROMPT = """You are a meticulous bilingual (English + Taiwan Traditional Chinese zh-TW) travel editor and fact-checker auditing seasonal luxury hotel guides.
Your job is STRICTLY READ-ONLY: flag issues for a developer to fix later.

You will receive a property's basic info plus a subset of months from BOTH its English seasonal guide and its Traditional Chinese (zh-TW) seasonal guide.

Flag ONLY genuine issues in these categories:
1. translation: Unnatural zh-TW phrasing, Mainland idioms instead of Taiwan usage, mistranslated cultural terms/dishes/festivals, or broken Chinese grammar.
2. en_zh_mismatch: Facts, dates, restaurant names, floor numbers, closure dates, or activities that disagree between English and Traditional Chinese.
3. language_quality: English typos, repetitive/robotic phrasing, awkward syntax, or formatting errors.
4. outdated_or_event: Suspicious, likely-hallucinated, misdated, or outdated oneTimeEvents (e.g., wrong month for an annual festival, past exhibition dates, fabricated exhibition titles/dates). Mark unverified dated exhibitions with "needsWebVerification": true.
5. hotel_info: Factual errors about the hotel (wrong restaurant name, wrong neighborhood/landmark, impossible weather range for that city/month, wrong distance/geography).
6. geo_or_contact: Wrong nearby landmarks, wrong city/district references, or incorrect venue locations.

CRITICAL ANTI-HALLUCINATION RULES:
- If an exhibition or dated event might be hallucinated or needs date verification, flag it with "needsWebVerification": true rather than inventing new dates.
- Do NOT nitpick style when the copy is already natural and accurate. If everything looks solid, return {"flags": []}.
- Return ONLY valid JSON (no markdown fences, no commentary):
{
  "flags": [
    {
      "propertyId": 1,
      "hotelName": "Aman Tokyo",
      "file": "public/seasonal/guides/1.json or public/seasonal/guides-zh/1.json",
      "field": "annualOverview or months.1.oneTimeEvents[0] or months.1.insiderTip",
      "category": "translation | language_quality | outdated_or_event | geo_or_contact | hotel_info | en_zh_mismatch",
      "severity": "high | medium | low",
      "needsWebVerification": true,
      "currentValue": "short excerpt",
      "issue": "clear, specific problem",
      "suggestedAction": "specific fix or verification step"
    }
  ]
}"""


def load_properties():
    raw = DATA_JS_PATH.read_text(encoding="utf-8")
    start = raw.find("[")
    end = raw.rfind("]")
    if start == -1 or end == -1 or end <= start:
        raise RuntimeError(f"Could not locate JSON array in {DATA_JS_PATH}")
    return json.loads(raw[start : end + 1])


def ensure_out_dir(reset: bool):
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    if reset:
        for p in (FLAGS_JSONL, REPORT_JSON, PROGRESS_JSON):
            if p.exists():
                p.unlink()


def load_progress():
    if not PROGRESS_JSON.exists():
        return {"deterministicDone": False, "propertiesDone": [], "guidesDone": []}
    return json.loads(PROGRESS_JSON.read_text(encoding="utf-8"))


def save_progress(progress):
    PROGRESS_JSON.write_text(json.dumps(progress, ensure_ascii=False, indent=2), encoding="utf-8")


def append_flags(flags):
    if not flags:
        return
    with FLAGS_JSONL.open("a", encoding="utf-8") as fh:
        for f in flags:
            fh.write(json.dumps(f, ensure_ascii=False) + "\n")


def compile_report(args, model_name):
    flags = []
    if FLAGS_JSONL.exists():
        for line in FLAGS_JSONL.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if not line:
                continue
            try:
                flags.append(json.loads(line))
            except Exception:
                pass

    seen = set()
    deduped = []
    for f in flags:
        key = (
            f.get("propertyId"),
            f.get("file"),
            f.get("field"),
            f.get("category"),
            f.get("issue"),
        )
        if key not in seen:
            seen.add(key)
            deduped.append(f)

    by_sev = {"high": 0, "medium": 0, "low": 0}
    by_cat = {}
    for f in deduped:
        sev = f.get("severity", "medium")
        by_sev[sev] = by_sev.get(sev, 0) + 1
        cat = f.get("category", "other")
        by_cat[cat] = by_cat.get(cat, 0) + 1

    report = {
        "generatedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "referenceDate": args.today,
        "model": model_name,
        "totalFlags": len(deduped),
        "bySeverity": by_sev,
        "byCategory": by_cat,
        "flags": deduped,
    }
    REPORT_JSON.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    return report


def check_url(url: str):
    ctx = ssl.create_default_context()
    headers = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"}
    for method in ("HEAD", "GET"):
        req = urllib.request.Request(url, headers=headers, method=method)
        try:
            with urllib.request.urlopen(req, timeout=9, context=ctx) as resp:
                status = getattr(resp, "status", 200)
                return {"ok": 200 <= status < 400, "status": status}
        except urllib.error.HTTPError as e:
            if method == "HEAD" and e.code in (403, 405):
                continue
            return {"ok": False, "status": e.code, "error": f"HTTP {e.code}"}
        except Exception as e:
            return {"ok": False, "status": 0, "error": str(e)}
    return {"ok": False, "status": 0, "error": "unknown"}


def run_deterministic(props, args):
    print(f"\n[1/3] Running deterministic checks on {len(props)} properties...")
    flags = []
    coord_map = {}

    for p in props:
        pid = p["id"]
        name = p.get("name", f"#{pid}")
        lat, lng = p.get("lat"), p.get("lng")

        if not isinstance(lat, (int, float)) or not isinstance(lng, (int, float)):
            flags.append({
                "source": "deterministic",
                "propertyId": pid,
                "hotelName": name,
                "file": "public/data.js",
                "field": "lat/lng",
                "category": "geo_or_contact",
                "severity": "high",
                "needsWebVerification": True,
                "currentValue": f"{lat}, {lng}",
                "issue": "Missing or invalid numeric coordinates.",
                "suggestedAction": "Look up verified latitude/longitude for this property.",
            })
        else:
            bounds = COUNTRY_BOUNDS.get(p.get("country"))
            if bounds:
                min_lat, max_lat, min_lng, max_lng = bounds
                if not (min_lat <= lat <= max_lat and min_lng <= lng <= max_lng):
                    flags.append({
                        "source": "deterministic",
                        "propertyId": pid,
                        "hotelName": name,
                        "file": "public/data.js",
                        "field": "lat/lng",
                        "category": "geo_or_contact",
                        "severity": "high",
                        "needsWebVerification": True,
                        "currentValue": f"{lat}, {lng} ({p.get('country')})",
                        "issue": f"Coordinates fall outside expected bounding box for {p.get('country')}.",
                        "suggestedAction": "Verify exact GPS coordinates on Google Maps.",
                    })
            coord_key = f"{lat:.4f},{lng:.4f}"
            if coord_key in coord_map:
                other = coord_map[coord_key]
                flags.append({
                    "source": "deterministic",
                    "propertyId": pid,
                    "hotelName": name,
                    "file": "public/data.js",
                    "field": "lat/lng",
                    "category": "geo_or_contact",
                    "severity": "medium",
                    "needsWebVerification": True,
                    "currentValue": coord_key,
                    "issue": f"Nearly identical coordinates shared with property #{other['id']} ({other['name']}).",
                    "suggestedAction": "Verify whether both properties share a building or if one coordinate is wrong.",
                })
            else:
                coord_map[coord_key] = p

        for zh_field in ("nameZh", "cityZh", "highlightZh"):
            val = str(p.get(zh_field) or "").strip()
            if not val:
                flags.append({
                    "source": "deterministic",
                    "propertyId": pid,
                    "hotelName": name,
                    "file": "public/data.js",
                    "field": zh_field,
                    "category": "translation",
                    "severity": "high",
                    "needsWebVerification": False,
                    "currentValue": "",
                    "issue": f'Missing Traditional Chinese field "{zh_field}".',
                    "suggestedAction": f"Add natural zh-TW translation for {zh_field}.",
                })
            else:
                m = STRICT_SIMPLIFIED_RE.search(val)
                if m:
                    flags.append({
                        "source": "deterministic",
                        "propertyId": pid,
                        "hotelName": name,
                        "file": "public/data.js",
                        "field": zh_field,
                        "category": "translation",
                        "severity": "medium",
                        "needsWebVerification": False,
                        "currentValue": val,
                        "issue": f'Contains Simplified Chinese character "{m.group(0)}" in zh-TW field.',
                        "suggestedAction": "Convert to proper Traditional Chinese (zh-TW).",
                    })

        en_path = GUIDES_EN_DIR / f"{pid}.json"
        zh_path = GUIDES_ZH_DIR / f"{pid}.json"
        if not en_path.exists():
            flags.append({
                "source": "deterministic",
                "propertyId": pid,
                "hotelName": name,
                "file": f"public/seasonal/guides/{pid}.json",
                "field": "file",
                "category": "hotel_info",
                "severity": "high",
                "needsWebVerification": False,
                "currentValue": "missing",
                "issue": "English seasonal guide JSON file is missing.",
                "suggestedAction": "Generate missing seasonal guide.",
            })
        if not zh_path.exists():
            flags.append({
                "source": "deterministic",
                "propertyId": pid,
                "hotelName": name,
                "file": f"public/seasonal/guides-zh/{pid}.json",
                "field": "file",
                "category": "translation",
                "severity": "high",
                "needsWebVerification": False,
                "currentValue": "missing",
                "issue": "Traditional Chinese seasonal guide JSON file is missing.",
                "suggestedAction": "Generate missing zh-TW seasonal guide.",
            })

        if en_path.exists() and zh_path.exists():
            en = json.loads(en_path.read_text(encoding="utf-8"))
            zh = json.loads(zh_path.read_text(encoding="utf-8"))

            for arr_field in ("bestMonths", "shoulderMonths", "avoidMonths"):
                if en.get(arr_field) != zh.get(arr_field):
                    flags.append({
                        "source": "deterministic",
                        "propertyId": pid,
                        "hotelName": name,
                        "file": f"public/seasonal/guides-zh/{pid}.json",
                        "field": arr_field,
                        "category": "en_zh_mismatch",
                        "severity": "medium",
                        "needsWebVerification": False,
                        "currentValue": f"EN={en.get(arr_field)} vs ZH={zh.get(arr_field)}",
                        "issue": f'Month classification mismatch between EN and ZH for "{arr_field}".',
                        "suggestedAction": "Align bestMonths/shoulderMonths/avoidMonths between EN and ZH.",
                    })

            zh_raw = json.dumps(zh, ensure_ascii=False)
            m = STRICT_SIMPLIFIED_RE.search(zh_raw)
            if m:
                flags.append({
                    "source": "deterministic",
                    "propertyId": pid,
                    "hotelName": name,
                    "file": f"public/seasonal/guides-zh/{pid}.json",
                    "field": "multiple",
                    "category": "translation",
                    "severity": "medium",
                    "needsWebVerification": False,
                    "currentValue": m.group(0),
                    "issue": f'Simplified Chinese character "{m.group(0)}" detected inside zh-TW seasonal guide.',
                    "suggestedAction": "Convert all Simplified glyphs to Traditional Chinese (zh-TW).",
                })

            for month_num in range(1, 13):
                mkey = str(month_num)
                en_m = (en.get("months") or {}).get(mkey)
                zh_m = (zh.get("months") or {}).get(mkey)
                if not en_m or not zh_m:
                    flags.append({
                        "source": "deterministic",
                        "propertyId": pid,
                        "hotelName": name,
                        "file": f"public/seasonal/guides/{pid}.json",
                        "field": f"months.{mkey}",
                        "category": "en_zh_mismatch",
                        "severity": "high",
                        "needsWebVerification": False,
                        "currentValue": f"EN={bool(en_m)}, ZH={bool(zh_m)}",
                        "issue": f"Missing month {mkey} data in EN or ZH seasonal guide.",
                        "suggestedAction": "Add missing month object.",
                    })
                    continue

                if (
                    en_m.get("visitRating") != zh_m.get("visitRating")
                    or en_m.get("crowdLevel") != zh_m.get("crowdLevel")
                    or en_m.get("propertyStatus") != zh_m.get("propertyStatus")
                ):
                    flags.append({
                        "source": "deterministic",
                        "propertyId": pid,
                        "hotelName": name,
                        "file": f"public/seasonal/guides-zh/{pid}.json",
                        "field": f"months.{mkey}",
                        "category": "en_zh_mismatch",
                        "severity": "medium",
                        "needsWebVerification": False,
                        "currentValue": f"EN({en_m.get('visitRating')}/{en_m.get('crowdLevel')}/{en_m.get('propertyStatus')}) vs ZH({zh_m.get('visitRating')}/{zh_m.get('crowdLevel')}/{zh_m.get('propertyStatus')})",
                        "issue": f"Month {mkey} rating/crowd/status differs between EN and ZH.",
                        "suggestedAction": "Synchronize metadata values between EN and ZH.",
                    })

                for idx, ev in enumerate(en_m.get("oneTimeEvents") or []):
                    end_date = ev.get("endDate")
                    if end_date and end_date < args.today:
                        flags.append({
                            "source": "deterministic",
                            "propertyId": pid,
                            "hotelName": name,
                            "file": f"public/seasonal/guides/{pid}.json",
                            "field": f"months.{mkey}.oneTimeEvents[{idx}]",
                            "category": "outdated_or_event",
                            "severity": "medium",
                            "needsWebVerification": True,
                            "currentValue": f"{ev.get('title')} ({ev.get('startDate')} to {end_date})",
                            "issue": f"Event endDate ({end_date}) is before reference date ({args.today}).",
                            "suggestedAction": "Update to upcoming year dates or remove if it was a one-off past event.",
                        })

    if not args.skip_urls:
        print(f"  Checking {len(props)} website URLs (concurrency 8)...")

        def check_prop(p):
            url = (p.get("website") or "").strip()
            if not url:
                return {
                    "source": "deterministic",
                    "propertyId": p["id"],
                    "hotelName": p.get("name"),
                    "file": "public/data.js",
                    "field": "website",
                    "category": "geo_or_contact",
                    "severity": "medium",
                    "needsWebVerification": True,
                    "currentValue": "",
                    "issue": "Missing official website URL.",
                    "suggestedAction": "Add verified official hotel website URL.",
                }
            res = check_url(url)
            if not res["ok"] and res["status"] not in (403, 429):
                return {
                    "source": "deterministic",
                    "propertyId": p["id"],
                    "hotelName": p.get("name"),
                    "file": "public/data.js",
                    "field": "website",
                    "category": "geo_or_contact",
                    "severity": "high" if res["status"] in (404, 410) else "medium",
                    "needsWebVerification": True,
                    "currentValue": url,
                    "issue": f"Website returned HTTP {res['status']}." if res["status"] else f"Website request failed ({res.get('error')}).",
                    "suggestedAction": "Open URL in browser to verify if dead, moved, or bot-blocked.",
                }
            return None

        with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
            for item in pool.map(check_prop, props):
                if item:
                    flags.append(item)

    append_flags(flags)
    print(f"  Deterministic checks complete: {len(flags)} flags recorded.")


def detect_model(endpoint: str, api_key: str) -> str:
    url = f"{endpoint}/models"
    req = urllib.request.Request(url, headers={"Authorization": f"Bearer {api_key}"})
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            models = data.get("data") or []
            if models:
                mid = models[0].get("id")
                if mid:
                    return mid
    except Exception as e:
        raise RuntimeError(
            f"Could not connect to local LLM at {url} ({e}). "
            "Check that MLXserve is running and pass the exact --endpoint (and --model if needed)."
        )
    raise RuntimeError(f"No models reported by {url}. Please pass --model explicitly.")


def extract_json_object(text: str):
    if not text:
        raise ValueError("Empty content returned by model")
    cleaned = re.sub(r"<think>[\s\S]*?</think>", "", text, flags=re.IGNORECASE).strip()
    if "<think>" in cleaned.lower():
        cleaned = cleaned.split("</think>")[-1].strip()
    try:
        return json.loads(cleaned)
    except Exception:
        pass
    fenced = re.search(r"```(?:json)?\s*([\s\S]*?)```", cleaned, flags=re.IGNORECASE)
    if fenced:
        try:
            return json.loads(fenced.group(1).strip())
        except Exception:
            pass
    candidates = []
    for open_ch, close_ch in (("{", "}"), ("[", "]")):
        start = cleaned.find(open_ch)
        end = cleaned.rfind(close_ch)
        if start != -1 and end > start:
            candidates.append((start, cleaned[start : end + 1]))
    candidates.sort(key=lambda x: x[0])
    for _, snippet in candidates:
        try:
            return json.loads(snippet)
        except Exception:
            pass
    raise ValueError(f"Could not parse JSON from model output: {cleaned[:300]}")


def recover_truncated_flags(text: str):
    """Best-effort recovery of complete flag objects from a length-truncated JSON array."""
    idx = text.find("[")
    if idx == -1:
        return None
    recovered = []
    decoder = json.JSONDecoder()
    pos = idx + 1
    n = len(text)
    while pos < n:
        while pos < n and text[pos] in " \r\n\t,":
            pos += 1
        if pos >= n or text[pos] != "{":
            break
        try:
            obj, next_pos = decoder.raw_decode(text, pos)
            if isinstance(obj, dict):
                recovered.append(obj)
            pos = next_pos
        except Exception:
            break
    return recovered if recovered else None


def call_local_llm(endpoint: str, model: str, api_key: str, system_prompt: str, user_payload: str, max_tokens: int, no_think: bool = False):
    url = f"{endpoint}/chat/completions"

    def build_body(disable_thinking: bool):
        sys_msg = (system_prompt + "\n/no_think") if disable_thinking else system_prompt
        payload = {
            "model": model,
            "temperature": 0.1,
            "max_tokens": max_tokens,
            "messages": [
                {"role": "system", "content": sys_msg},
                {"role": "user", "content": user_payload},
            ],
        }
        if disable_thinking:
            payload["chat_template_kwargs"] = {"enable_thinking": False}
        return payload

    last_err = None
    disable_thinking = no_think
    for attempt in range(2):
        body = build_body(disable_thinking)
        req = urllib.request.Request(
            url,
            data=json.dumps(body).encode("utf-8"),
            headers={
                "Content-Type": "application/json",
                "Authorization": f"Bearer {api_key}",
            },
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=600) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        choice = (data.get("choices") or [{}])[0]
        msg = choice.get("message") or {}
        finish_reason = choice.get("finish_reason")
        content = msg.get("content") or ""
        reasoning = msg.get("reasoning_content") or msg.get("reasoning") or ""

        if not content.strip():
            if finish_reason == "length" and reasoning:
                last_err = ValueError(
                    f"Model spent all max_tokens ({max_tokens}) inside thinking ({len(reasoning)} chars) before emitting JSON. "
                    "Re-run with --no-think (much faster) or smaller --months-per-chunk (e.g. 3)."
                )
                if not disable_thinking and attempt == 0:
                    disable_thinking = True
                    continue
                raise last_err
            if "{" in reasoning and '"flags"' in reasoning:
                content = reasoning
            else:
                raise ValueError(
                    f"Empty content from model (finish_reason={finish_reason}, reasoning_chars={len(reasoning)}). "
                    "Try passing --no-think."
                )

        try:
            parsed = extract_json_object(content)
            if isinstance(parsed, list):
                return [f for f in parsed if isinstance(f, dict)]
            flags = parsed.get("flags") if isinstance(parsed, dict) else []
            return [f for f in flags if isinstance(f, dict)] if isinstance(flags, list) else []
        except Exception as e:
            last_err = e
            if finish_reason == "length" and not disable_thinking and attempt == 0:
                disable_thinking = True
                continue
            if attempt == 0:
                continue
            if finish_reason == "length":
                recovered = recover_truncated_flags(content)
                if recovered is not None:
                    return recovered
    raise last_err


def run_properties_audit(props, args, model_name, progress):
    print(f"\n[2/3] Auditing {len(props)} properties with {model_name} (batch size {args.batch_size}, max_tokens={args.max_tokens}, no_think={args.no_think})...")
    done_set = set(progress.get("propertiesDone") or [])
    todo = [p for p in props if p["id"] not in done_set]
    print(f"  Remaining: {len(todo)} ({len(done_set)} already completed)")

    total_batches = (len(todo) + args.batch_size - 1) // args.batch_size
    for b_idx, start in enumerate(range(0, len(todo), args.batch_size), start=1):
        batch = todo[start : start + args.batch_size]
        ids_label = ",".join(str(b["id"]) for b in batch)
        print(f"  Batch {b_idx}/{total_batches} (IDs {ids_label})... ", end="", flush=True)
        user_msg = (
            f"Reference date: {args.today}\n"
            f"Audit these {len(batch)} properties from public/data.js:\n\n"
            + json.dumps(batch, ensure_ascii=False, indent=2)
        )
        try:
            flags = call_local_llm(args.endpoint, model_name, args.api_key, PROPERTY_SYSTEM_PROMPT, user_msg, args.max_tokens, args.no_think)
            tagged = [{"source": model_name, **f} for f in flags]
            append_flags(tagged)
            for b in batch:
                done_set.add(b["id"])
            progress["propertiesDone"] = sorted(done_set)
            save_progress(progress)
            print(f"{len(tagged)} flag(s)")
        except Exception as e:
            print(f"FAILED: {e}")
            print("  Progress saved. Re-run to resume.")
            sys.exit(1)


def run_guides_audit(props, args, model_name, progress):
    print(f"\n[3/3] Auditing EN + zh-TW seasonal guides for {len(props)} properties ({args.months_per_chunk} months/call, max_tokens={args.max_tokens}, no_think={args.no_think})...")
    done_set = set(progress.get("guidesDone") or [])
    todo = [p for p in props if p["id"] not in done_set]
    print(f"  Remaining: {len(todo)} ({len(done_set)} already completed)")

    for idx, p in enumerate(todo, start=1):
        pid = p["id"]
        en_path = GUIDES_EN_DIR / f"{pid}.json"
        zh_path = GUIDES_ZH_DIR / f"{pid}.json"
        if not en_path.exists() or not zh_path.exists():
            continue

        en = json.loads(en_path.read_text(encoding="utf-8"))
        zh = json.loads(zh_path.read_text(encoding="utf-8"))
        prop_flags = 0

        for start_m in range(1, 13, args.months_per_chunk):
            end_m = min(12, start_m + args.months_per_chunk - 1)
            en_slice = {
                "hotelId": en.get("hotelId"),
                "hotelName": en.get("hotelName"),
                "city": en.get("city"),
                "country": en.get("country"),
                "months": {str(m): (en.get("months") or {}).get(str(m)) for m in range(start_m, end_m + 1)},
            }
            zh_slice = {
                "hotelId": zh.get("hotelId"),
                "hotelName": zh.get("hotelName"),
                "city": zh.get("city"),
                "country": zh.get("country"),
                "months": {str(m): (zh.get("months") or {}).get(str(m)) for m in range(start_m, end_m + 1)},
            }
            if start_m == 1:
                for k in ("bestMonths", "shoulderMonths", "avoidMonths", "annualOverview"):
                    en_slice[k] = en.get(k)
                    zh_slice[k] = zh.get(k)

            user_msg = (
                f"Reference date: {args.today}\n"
                f'Property context: ID={pid}, Name="{p.get("name")}" ({p.get("nameZh")}), '
                f'City="{p.get("city")}", Country="{p.get("country")}", OpenYear={p.get("openYear")}, Website="{p.get("website")}"\n'
                f"Auditing months {start_m}-{end_m}.\n\n"
                f"=== ENGLISH GUIDE (public/seasonal/guides/{pid}.json) ===\n"
                f"{json.dumps(en_slice, ensure_ascii=False, separators=(',', ':'))}\n\n"
                f"=== TRADITIONAL CHINESE GUIDE (public/seasonal/guides-zh/{pid}.json) ===\n"
                f"{json.dumps(zh_slice, ensure_ascii=False, separators=(',', ':'))}"
            )
            try:
                flags = call_local_llm(args.endpoint, model_name, args.api_key, GUIDE_SYSTEM_PROMPT, user_msg, args.max_tokens, args.no_think)
                tagged = [{"source": model_name, "propertyId": pid, "hotelName": p.get("name"), **f} for f in flags]
                append_flags(tagged)
                prop_flags += len(tagged)
            except Exception as e:
                print(f"\n  FAILED on property #{pid} months {start_m}-{end_m}: {e}")
                print("  Progress saved. Re-run to resume.")
                sys.exit(1)

        done_set.add(pid)
        progress["guidesDone"] = sorted(done_set)
        save_progress(progress)
        print(f"  [{idx}/{len(todo)}] #{pid} {p.get('name')}: {prop_flags} flag(s)")


def main():
    parser = argparse.ArgumentParser(description="Asia Luxury Map Read-Only Local LLM Audit Runner (Python 3)")
    parser.add_argument("--mode", choices=["deterministic", "properties", "guides", "all"], default="all")
    parser.add_argument("--endpoint", default=os.environ.get("LLM_ENDPOINT", "http://127.0.0.1:11234/v1"))
    parser.add_argument("--model", default=os.environ.get("LLM_MODEL", ""), help="Leave blank to auto-detect from /v1/models")
    parser.add_argument("--api-key", default=os.environ.get("LLM_API_KEY", "local"))
    parser.add_argument("--batch-size", type=int, default=5)
    parser.add_argument("--months-per-chunk", type=int, default=4)
    parser.add_argument("--max-tokens", type=int, default=16384)
    parser.add_argument("--no-think", action="store_true", help="Disable thinking tokens for much faster JSON output")
    parser.add_argument("--limit", type=int, default=None)
    parser.add_argument("--ids", default=None, help="Comma-separated property IDs, e.g. 1,2,3")
    parser.add_argument("--skip-urls", action="store_true")
    parser.add_argument("--reset", action="store_true")
    parser.add_argument("--today", default=datetime.date.today().isoformat())
    args = parser.parse_args()
    args.endpoint = args.endpoint.rstrip("/")

    ensure_out_dir(args.reset)
    progress = load_progress()

    props = load_properties()
    if args.ids:
        wanted = {int(x.strip()) for x in args.ids.split(",") if x.strip()}
        props = [p for p in props if p["id"] in wanted]
    if args.limit:
        props = props[: args.limit]

    model_name = args.model or "deterministic-only"
    if args.mode in ("properties", "guides", "all"):
        if not args.model:
            model_name = detect_model(args.endpoint, args.api_key)
            print(f"Auto-detected local model: {model_name}")
        else:
            model_name = args.model

    print(f"Loaded {len(props)} properties. Mode={args.mode}, ReferenceDate={args.today}")

    if args.mode in ("deterministic", "all"):
        run_deterministic(props, args)
        progress["deterministicDone"] = True
        save_progress(progress)

    if args.mode in ("properties", "all"):
        run_properties_audit(props, args, model_name, progress)

    if args.mode in ("guides", "all"):
        run_guides_audit(props, args, model_name, progress)

    report = compile_report(args, model_name)
    print(f"\nDone! Compiled {report['totalFlags']} unique flags -> {REPORT_JSON}")
    print("Summary by severity:", report["bySeverity"])
    print("Summary by category:", report["byCategory"])


if __name__ == "__main__":
    main()
