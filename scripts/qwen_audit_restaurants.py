#!/usr/bin/env python3
"""
Asia Luxury Map — Local Qwen (MLXserve / Ollama / LM Studio) Japan Dining Audit Runner

Zero external dependencies (Python 3 standard library only).
STRICTLY READ-ONLY: never modifies public/restaurants-database-japan.json.
Writes resumable flags and compiled reports to ./audit-output-restaurants/:
  - flags.jsonl
  - progress.json
  - audit-report.json
  - audit-summary.md

Usage examples (on macOS with MLXserve running at http://127.0.0.1:11234/v1):
  # 1) Audit ONLY the 34 newly added Tofu/Shojin & Vegan venues (IDs 10573–10606)
  python3 scripts/qwen_audit_restaurants.py --min-id 10573 --no-think --reset

  # 2) Quick 4-venue smoke test first
  python3 scripts/qwen_audit_restaurants.py --min-id 10573 --limit 4 --no-think --skip-urls --reset

  # 3) Audit the entire 598-venue Japan dining database
  python3 scripts/qwen_audit_restaurants.py --no-think

  # 4) Explicit endpoint / model override (optional — auto-detects from /v1/models)
  python3 scripts/qwen_audit_restaurants.py --min-id 10573 --endpoint http://127.0.0.1:11234/v1 --model "Qwen Flash-Next iQ 4.7bpw" --no-think --reset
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
DEFAULT_INPUT = ROOT / "public" / "restaurants-database-japan.json"
DEFAULT_OUT_DIR = ROOT / "audit-output-restaurants"

VALID_CUISINES = {
    "sushi", "kaiseki-kappo", "tempura", "yakitori", "wagyu-yakiniku",
    "ramen", "soba-udon", "tonkatsu-yoshoku", "unagi-fugu-crab",
    "tofu-shojin", "regional-specialty", "curry", "french", "italian", "spanish",
    "chinese-asian", "pizza", "izakaya",
    "dessert-sweets", "bakery-cafe", "tea-salon", "coffee-kissaten",
}
VALID_DIETARY_TIERS = {"vegan", "vegetarian", "veg-on-request"}
VALID_BOOKING = {"walk-in", "easy-online", "concierge", "hard", "regulars-only"}
VALID_REGIONS = {
    "japan-tokyo", "japan-kyoto", "japan-osaka", "japan-hokkaido",
    "japan-kyushu", "japan-hakone", "japan-okinawa", "japan-other",
}
VALID_MEALS = {"breakfast", "lunch", "afternoon", "dinner"}

STRICT_SIMPLIFIED_RE = re.compile(
    r"[万与专业两严个丰临为举么义乐习乡书买乱亚产亲亿仅从仓仪们价众优会伟传伤伦体儿党兰关兴养写军农凤凭凯刘则刚创剂剑劝办务励劲劳势勋汇区医华协单卖卢卫厂厅历厉压厌厕参双变号叹听启员响团园围图圆圣场坏块坚坛墙层岁岛广庆应张当录总态怀战护报担拥择换据数无时术机权条来极构标树样桥检楼欢气汉汤湾湿滩灵点热营爱独环现电画疗盘礼离种积简红约级纪纯纸线组细织终经结给绝统继维绿编网罗联艺节苏荣药获蓝见观规视览觉计订认议记讲许论设访证评识词译试诗诚话该详语误说请读调谈谢贝负财责质购贵费资赏赞车转轮轻载达过运还这进远连选邮邻钟铁银错镜长门问闲间闻阁阅队阳阴际陆险随难页顶项顺须顾预领题颜风飞饭饮饰馆马验鱼鲜鸟鸡鹤盐齐龙]"
)
CJK_RE = re.compile(r"[\u3040-\u30ff\u4e00-\u9fff]")

NON_TW_RULES = [
    (re.compile(r"酒店"), "Use 飯店 instead of 酒店 (house zh-TW style)"),
    (re.compile(r"(?<!地下)地鐵"), "Use 地下鐵 instead of 地鐵"),
    (re.compile(r"性價比"), "Use CP 值 instead of 性價比"),
    (re.compile(r"質量"), "Use 品質 instead of 質量"),
    (re.compile(r"視頻"), "Use 影片 instead of 視頻"),
    (re.compile(r"打車|出租車"), "Use 計程車 instead of 打車/出租車"),
    (re.compile(r"公交"), "Use 公車 instead of 公交"),
    (re.compile(r"信息"), "Use 資訊 instead of 信息"),
    (re.compile(r"芝士"), "Use 起司 instead of 芝士"),
    (re.compile(r"牛角包"), "Use 可頌 instead of 牛角包"),
    (re.compile(r"三文治"), "Use 三明治 instead of 三文治"),
    (re.compile(r"雪糕|冰激凌"), "Use 冰淇淋 / 霜淇淋"),
    (re.compile(r"土豆"), "Use 馬鈴薯 instead of 土豆"),
    (re.compile(r"意大利"), "Use 義大利 instead of 意大利"),
    (re.compile(r"黃油"), "Use 奶油 instead of 黃油"),
    (re.compile(r"酸奶"), "Use 優格 / 優酪乳"),
    (re.compile(r"米芝蓮"), "Use 米其林 instead of 米芝蓮"),
    (re.compile(r"網紅|吃貨|絕絕子"), "Avoid PRC slang in editorial copy"),
]

ZH_FIELDS = [
    "nameZh", "chinese_name", "prefecture_zh", "city_zh", "neighborhood_zh",
    "cuisine_zh", "description_zh", "booking_strategy_zh",
    "practical_notes_zh", "family_and_children_policy_zh", "dietary_note_zh",
]
EN_FIELDS = [
    "name", "address", "neighborhood", "city", "cuisine_type",
    "description", "booking_strategy", "practical_notes",
    "family_and_children_policy", "dietary_note",
]

RESTAURANT_SYSTEM_PROMPT = """You are a meticulous bilingual (English + Taiwan Traditional Chinese zh-TW + Japanese) Japan dining data auditor for a luxury travel guide ("Asia Luxury Map").
Your job is STRICTLY READ-ONLY: flag genuine errors or contradictions for a developer to fix later.

Audit each Japan restaurant/bakery/cafe/sweets record for:
1. venue_info:
   - Internal contradictions: e.g., booking_difficulty is "walk-in" while booking_strategy says reservation-only (or vice versa); closed_days contradicts the days mentioned in booking_strategy / booking_strategy_zh; meal_periods misses breakfast/dinner when hours clearly serve it; wrong cuisine_category (valid categories include tofu-shojin, pizza, izakaya, chinese-asian, dessert-sweets, bakery-cafe, tea-salon, coffee-kissaten, regional-specialty, etc.).
   - Dietary & dashi contradictions: e.g., dietary_tier is "vegan" while description/practical_notes mention bonito/fish dashi, egg, dairy, or Wagyu; or dietary_note disagrees with practical_notes about advance-notice requirements.
   - Known factual errors: known permanent closure or branch relocation, wrong chef name, wrong award/founding year, or misnamed signature dish/Japanese reading.
2. en_zh_mismatch:
   - Facts, opening hours, closed days, booking methods, dietary/dashi notes, dishes, locations, or walking distances that disagree between English and Traditional Chinese fields.
3. translation:
   - Unnatural Taiwan Traditional Chinese (zh-TW), Mainland Chinese idioms (e.g. 酒店, 性價比, 黃油, 芝士, 意大利, 地鐵), literal mistranslations (e.g. translating "free-range" as 免費), duplicated words, or awkward katakana/Japanese transliterations.
4. language_quality:
   - English or Chinese typos, grammar errors, formatting glitches, or overly informal slang that clashes with an editorial travel guide.
5. geo_or_contact:
   - Address ward/city/prefecture mismatches (e.g., Marunouchi listed as Chuo-ku instead of Chiyoda-ku, wrong station/ward), obviously wrong lat/lng for that city/ward, or mismatched/malformed website domain.

CRITICAL ANTI-HALLUCINATION RULES:
- NEVER invent GPS coordinates, phone numbers, exact Tabelog scores, or unverified URLs from memory.
- If a venue may have closed/relocated, or its coordinates/hours/ward/URL need live confirmation, flag it with "needsWebVerification": true and explain what to check.
- Only report genuine issues. Do NOT nitpick clean editorial copy. If all records in a batch look solid, return {"flags": []}.
- Return ONLY a valid JSON object matching this exact schema (no markdown fences, no extra prose):
{
  "flags": [
    {
      "restaurantId": 10550,
      "restaurantName": "Brasserie VIRON Marunouchi",
      "field": "address | booking_difficulty | closed_days | description_zh | nameZh | etc.",
      "category": "venue_info | en_zh_mismatch | translation | language_quality | geo_or_contact",
      "severity": "high | medium | low",
      "needsWebVerification": false,
      "currentValue": "short snippet of current value",
      "issue": "clear, specific description of the problem",
      "suggestedFix": "exact corrected text (if deterministic/linguistic) or what to verify online"
    }
  ]
}"""


def ensure_out_dir(out_dir: Path, reset: bool):
    out_dir.mkdir(parents=True, exist_ok=True)
    if reset:
        for name in ("flags.jsonl", "progress.json", "audit-report.json", "audit-summary.md"):
            p = out_dir / name
            if p.exists():
                p.unlink()


def load_progress(out_dir: Path):
    p = out_dir / "progress.json"
    if not p.exists():
        return {"deterministicDone": False, "llmDone": []}
    return json.loads(p.read_text(encoding="utf-8"))


def save_progress(out_dir: Path, progress):
    (out_dir / "progress.json").write_text(
        json.dumps(progress, ensure_ascii=False, indent=2), encoding="utf-8"
    )


def append_flags(out_dir: Path, flags):
    if not flags:
        return
    with (out_dir / "flags.jsonl").open("a", encoding="utf-8") as fh:
        for f in flags:
            fh.write(json.dumps(f, ensure_ascii=False) + "\n")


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
            return {"ok": False, "status": 0, "error": str(e)[:100]}
    return {"ok": False, "status": 0, "error": "unknown"}


def run_deterministic(all_venues, targets, args, out_dir: Path):
    print(f"\n[1/2] Running deterministic checks on {len(targets)} venues (out of {len(all_venues)})...")
    flags = []

    seen_ids = set()
    for r in all_venues:
        rid = r.get("id")
        if rid in seen_ids:
            flags.append({
                "source": "deterministic",
                "restaurantId": rid,
                "restaurantName": r.get("name"),
                "field": "id",
                "category": "venue_info",
                "severity": "high",
                "needsWebVerification": False,
                "currentValue": str(rid),
                "issue": "Duplicate restaurant ID in dataset.",
                "suggestedFix": "Assign a unique ID.",
            })
        seen_ids.add(rid)

    req_fields = [
        "id", "name", "nameZh", "japanese_name", "lat", "lng",
        "region", "cuisine_category", "booking_difficulty", "description", "description_zh",
    ]
    for r in targets:
        rid = r.get("id")
        rname = r.get("name", f"#{rid}")

        for k in req_fields:
            if r.get(k) in (None, ""):
                flags.append({
                    "source": "deterministic",
                    "restaurantId": rid,
                    "restaurantName": rname,
                    "field": k,
                    "category": "venue_info",
                    "severity": "high",
                    "needsWebVerification": False,
                    "currentValue": "",
                    "issue": f"Missing required field '{k}'.",
                    "suggestedFix": f"Populate '{k}'.",
                })

        if r.get("cuisine_category") not in VALID_CUISINES:
            flags.append({
                "source": "deterministic",
                "restaurantId": rid,
                "restaurantName": rname,
                "field": "cuisine_category",
                "category": "venue_info",
                "severity": "high",
                "needsWebVerification": False,
                "currentValue": str(r.get("cuisine_category")),
                "issue": "Unknown cuisine_category not recognized by UI.",
                "suggestedFix": "Map to a valid cuisine_category.",
            })
        if r.get("booking_difficulty") not in VALID_BOOKING:
            flags.append({
                "source": "deterministic",
                "restaurantId": rid,
                "restaurantName": rname,
                "field": "booking_difficulty",
                "category": "venue_info",
                "severity": "high",
                "needsWebVerification": False,
                "currentValue": str(r.get("booking_difficulty")),
                "issue": "Unknown booking_difficulty value.",
                "suggestedFix": "Use walk-in, easy-online, concierge, hard, or regulars-only.",
            })
        if r.get("region") not in VALID_REGIONS:
            flags.append({
                "source": "deterministic",
                "restaurantId": rid,
                "restaurantName": rname,
                "field": "region",
                "category": "geo_or_contact",
                "severity": "high",
                "needsWebVerification": False,
                "currentValue": str(r.get("region")),
                "issue": "Unknown region code.",
                "suggestedFix": "Use a valid japan-* region code.",
            })

        lat, lng = r.get("lat"), r.get("lng")
        if not isinstance(lat, (int, float)) or not isinstance(lng, (int, float)) or not (24.0 <= lat <= 45.8 and 122.5 <= lng <= 146.0):
            flags.append({
                "source": "deterministic",
                "restaurantId": rid,
                "restaurantName": rname,
                "field": "lat/lng",
                "category": "geo_or_contact",
                "severity": "high",
                "needsWebVerification": True,
                "currentValue": f"{lat}, {lng}",
                "issue": "Coordinates missing or outside Japan bounding box.",
                "suggestedFix": "Verify coordinates on Google Maps.",
            })

        for m in (r.get("meal_periods") or []):
            if m not in VALID_MEALS:
                flags.append({
                    "source": "deterministic",
                    "restaurantId": rid,
                    "restaurantName": rname,
                    "field": "meal_periods",
                    "category": "venue_info",
                    "severity": "medium",
                    "needsWebVerification": False,
                    "currentValue": str(m),
                    "issue": f"Unknown meal_period '{m}'.",
                    "suggestedFix": "Use breakfast, lunch, afternoon, or dinner.",
                })

        d_tier = r.get("dietary_tier")
        if d_tier is not None:
            if d_tier not in VALID_DIETARY_TIERS:
                flags.append({
                    "source": "deterministic",
                    "restaurantId": rid,
                    "restaurantName": rname,
                    "field": "dietary_tier",
                    "category": "venue_info",
                    "severity": "high",
                    "needsWebVerification": False,
                    "currentValue": str(d_tier),
                    "issue": f"Unknown dietary_tier '{d_tier}'.",
                    "suggestedFix": "Use vegan, vegetarian, or veg-on-request.",
                })
            if not r.get("dietary_note") or not r.get("dietary_note_zh"):
                flags.append({
                    "source": "deterministic",
                    "restaurantId": rid,
                    "restaurantName": rname,
                    "field": "dietary_note",
                    "category": "venue_info",
                    "severity": "medium",
                    "needsWebVerification": False,
                    "currentValue": str(d_tier),
                    "issue": "Venue has dietary_tier but is missing dietary_note or dietary_note_zh.",
                    "suggestedFix": "Provide bilingual dietary_note and dietary_note_zh explaining dashi/booking rules.",
                })

        for field in ZH_FIELDS:
            val = str(r.get(field) or "")
            if not val:
                continue
            for pat, label in NON_TW_RULES:
                if pat.search(val):
                    flags.append({
                        "source": "deterministic",
                        "restaurantId": rid,
                        "restaurantName": rname,
                        "field": field,
                        "category": "translation",
                        "severity": "medium",
                        "needsWebVerification": False,
                        "currentValue": val[:100],
                        "issue": label,
                        "suggestedFix": label,
                    })
            simp = STRICT_SIMPLIFIED_RE.search(val)
            if simp:
                flags.append({
                    "source": "deterministic",
                    "restaurantId": rid,
                    "restaurantName": rname,
                    "field": field,
                    "category": "translation",
                    "severity": "medium",
                    "needsWebVerification": False,
                    "currentValue": val[:100],
                    "issue": f"Simplified Chinese character '{simp.group(0)}' detected.",
                    "suggestedFix": "Convert to Traditional Chinese (zh-TW).",
                })

        for field in EN_FIELDS:
            val = str(r.get(field) or "")
            if val and CJK_RE.search(val):
                flags.append({
                    "source": "deterministic",
                    "restaurantId": rid,
                    "restaurantName": rname,
                    "field": field,
                    "category": "language_quality",
                    "severity": "low",
                    "needsWebVerification": False,
                    "currentValue": val[:100],
                    "issue": "Inline CJK characters inside English field.",
                    "suggestedFix": "Romanize or keep Japanese strictly in japanese_name.",
                })

    if not args.skip_urls:
        url_items = []
        for r in targets:
            if r.get("website"):
                url_items.append((r["id"], r["name"], "website", r["website"]))
            if r.get("reservation_url") and r.get("reservation_url") != r.get("website"):
                url_items.append((r["id"], r["name"], "reservation_url", r["reservation_url"]))
        print(f"  Checking {len(url_items)} website/reservation URLs (concurrency 8)...")

        def worker(item):
            rid, rname, field, url = item
            res = check_url(url)
            if not res["ok"] and res["status"] not in (403, 429):
                return {
                    "source": "deterministic",
                    "restaurantId": rid,
                    "restaurantName": rname,
                    "field": field,
                    "category": "geo_or_contact",
                    "severity": "high" if res["status"] in (404, 410) else "medium",
                    "needsWebVerification": True,
                    "currentValue": url,
                    "issue": f"URL returned HTTP {res['status']}." if res["status"] else f"URL failed ({res.get('error')}).",
                    "suggestedFix": "Verify live URL in browser.",
                }
            return None

        with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
            for hit in pool.map(worker, url_items):
                if hit:
                    flags.append(hit)

    append_flags(out_dir, flags)
    print(f"  Deterministic checks complete: {len(flags)} flag(s).")


def detect_model(endpoint: str, api_key: str) -> str:
    url = f"{endpoint}/models"
    req = urllib.request.Request(url, headers={"Authorization": f"Bearer {api_key}"})
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            models = data.get("data") or []
            if models and models[0].get("id"):
                return models[0]["id"]
    except Exception as e:
        raise RuntimeError(
            f"Could not connect to local MLX server at {url} ({e}). "
            "Make sure MLXserve is running and pass the exact --endpoint (default http://127.0.0.1:11234/v1)."
        )
    raise RuntimeError(f"No active model reported by {url}. Pass --model explicitly.")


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
    for open_ch, close_ch in (("{", "}"), ("[", "]")):
        start = cleaned.find(open_ch)
        end = cleaned.rfind(close_ch)
        if start != -1 and end > start:
            try:
                return json.loads(cleaned[start : end + 1])
            except Exception:
                pass
    raise ValueError(f"Could not parse JSON from model output: {cleaned[:300]}")


def recover_truncated_flags(text: str):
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


def call_local_llm(endpoint: str, model: str, api_key: str, system_prompt: str, user_payload: str, max_tokens: int, no_think: bool):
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
                    f"Model exhausted max_tokens ({max_tokens}) during thinking. Re-run with --no-think."
                )
                if not disable_thinking and attempt == 0:
                    disable_thinking = True
                    continue
                raise last_err
            if "{" in reasoning and '"flags"' in reasoning:
                content = reasoning
            else:
                raise ValueError(f"Empty content (finish_reason={finish_reason}). Try --no-think.")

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


def compact_record_for_llm(r):
    """Strip bulky computed hotel arrays so the model focuses 100% on venue facts & copy."""
    keys = [
        "id", "pillar", "name", "japanese_name", "nameZh", "prefecture", "prefecture_zh",
        "city", "city_zh", "neighborhood", "neighborhood_zh", "address", "address_ja",
        "lat", "lng", "cuisine_category", "cuisine_type", "cuisine_zh",
        "dietary_tier", "dietary_options", "dietary_note", "dietary_note_zh",
        "price_range", "estimated_budget_jpy", "michelin_stars", "michelin_award", "michelin_green_star",
        "tabelog_score", "tabelog_award", "booking_difficulty", "booking_platforms",
        "meal_periods", "closed_days", "website", "reservation_url",
        "description", "description_zh", "signature_dishes", "signature_dishes_zh",
        "booking_strategy", "booking_strategy_zh",
        "family_and_children_policy", "family_and_children_policy_zh",
        "practical_notes", "practical_notes_zh",
    ]
    return {k: r.get(k) for k in keys if k in r}


def run_llm_audit(targets, args, model_name, progress, out_dir: Path):
    print(f"\n[2/2] Auditing {len(targets)} Japan dining venues with {model_name} (batch={args.batch_size}, no_think={args.no_think})...")
    done_set = set(progress.get("llmDone") or [])
    todo = [r for r in targets if r["id"] not in done_set]
    print(f"  Remaining: {len(todo)} ({len(done_set)} already completed)")

    total_batches = (len(todo) + args.batch_size - 1) // args.batch_size
    for b_idx, start in enumerate(range(0, len(todo), args.batch_size), start=1):
        batch = todo[start : start + args.batch_size]
        ids_label = ",".join(str(b["id"]) for b in batch)
        print(f"  Batch {b_idx}/{total_batches} (IDs {ids_label})... ", end="", flush=True)
        compact = [compact_record_for_llm(b) for b in batch]
        user_msg = (
            f"Reference date: {args.today}\n"
            f"Audit these {len(compact)} Japan dining venues from public/restaurants-database-japan.json:\n\n"
            + json.dumps(compact, ensure_ascii=False, indent=2)
        )
        try:
            flags = call_local_llm(
                args.endpoint, model_name, args.api_key,
                RESTAURANT_SYSTEM_PROMPT, user_msg, args.max_tokens, args.no_think
            )
            tagged = [{"source": model_name, **f} for f in flags]
            append_flags(out_dir, tagged)
            for b in batch:
                done_set.add(b["id"])
            progress["llmDone"] = sorted(done_set)
            save_progress(out_dir, progress)
            print(f"{len(tagged)} flag(s)")
        except Exception as e:
            print(f"FAILED: {e}")
            print("  Progress saved. Re-run the same command to resume.")
            sys.exit(1)


def compile_report(args, model_name, out_dir: Path, audited_count: int):
    flags = []
    jsonl = out_dir / "flags.jsonl"
    if jsonl.exists():
        for line in jsonl.read_text(encoding="utf-8").splitlines():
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
            f.get("restaurantId"),
            f.get("field"),
            f.get("category"),
            f.get("issue"),
        )
        if key not in seen:
            seen.add(key)
            deduped.append(f)

    sev_rank = {"high": 0, "medium": 1, "low": 2}
    deduped.sort(key=lambda x: (sev_rank.get(x.get("severity", "medium"), 1), x.get("restaurantId") or 0))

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
        "auditedCount": audited_count,
        "totalFlags": len(deduped),
        "bySeverity": by_sev,
        "byCategory": by_cat,
        "flags": deduped,
    }
    report_path = out_dir / "audit-report.json"
    report_path.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")

    md_lines = [
        "# Japan Dining Local LLM Audit Summary",
        "",
        f"- **Generated:** {report['generatedAt']}",
        f"- **Model:** `{model_name}`",
        f"- **Venues Audited:** {audited_count}",
        f"- **Total Flags:** {len(deduped)} (High: {by_sev['high']}, Medium: {by_sev['medium']}, Low: {by_sev['low']})",
        "",
    ]
    for f in deduped:
        web = " *(needs web check)*" if f.get("needsWebVerification") else ""
        md_lines.append(
            f"- **[{str(f.get('severity', 'medium')).upper()}] #{f.get('restaurantId')} {f.get('restaurantName')}** "
            f"`{f.get('field')}` ({f.get('category')}){web}: {f.get('issue')} "
            f"→ *Fix:* {f.get('suggestedFix') or f.get('suggestedAction') or ''}"
        )
    md_path = out_dir / "audit-summary.md"
    md_path.write_text("\n".join(md_lines) + "\n", encoding="utf-8")
    return report, report_path, md_path


def main():
    parser = argparse.ArgumentParser(description="Asia Luxury Map — Local MLX Qwen Japan Dining Auditor")
    parser.add_argument("--input", default=str(DEFAULT_INPUT))
    parser.add_argument("--out-dir", default=str(DEFAULT_OUT_DIR))
    parser.add_argument("--mode", choices=["deterministic", "llm", "all"], default="all")
    parser.add_argument("--endpoint", default=os.environ.get("LLM_ENDPOINT", "http://127.0.0.1:11234/v1"))
    parser.add_argument("--model", default=os.environ.get("LLM_MODEL", ""), help="Leave blank to auto-detect from /v1/models")
    parser.add_argument("--api-key", default=os.environ.get("LLM_API_KEY", "local"))
    parser.add_argument("--min-id", type=int, default=0, help="Only audit venues with id >= min-id (e.g. 10507 for the 66 new spots)")
    parser.add_argument("--max-id", type=int, default=999999999)
    parser.add_argument("--ids", default=None, help="Comma-separated specific restaurant IDs")
    parser.add_argument("--limit", type=int, default=None, help="Limit number of venues (great for testing)")
    parser.add_argument("--batch-size", type=int, default=4, help="Venues per LLM call (default: 4)")
    parser.add_argument("--max-tokens", type=int, default=8192)
    parser.add_argument("--no-think", action="store_true", help="Disable thinking tokens for faster, cleaner JSON")
    parser.add_argument("--skip-urls", action="store_true", help="Skip live HTTP URL checks in deterministic mode")
    parser.add_argument("--reset", action="store_true", help="Clear previous progress and start fresh")
    parser.add_argument("--today", default=datetime.date.today().isoformat())
    args = parser.parse_args()
    args.endpoint = args.endpoint.rstrip("/")

    out_dir = Path(args.out_dir)
    ensure_out_dir(out_dir, args.reset)
    progress = load_progress(out_dir)

    all_venues = json.loads(Path(args.input).read_text(encoding="utf-8"))
    targets = [r for r in all_venues if args.min_id <= r.get("id", 0) <= args.max_id]
    if args.ids:
        wanted = {int(x.strip()) for x in args.ids.split(",") if x.strip()}
        targets = [r for r in targets if r.get("id") in wanted]
    if args.limit:
        targets = targets[: args.limit]

    model_name = args.model or "deterministic-only"
    if args.mode in ("llm", "all"):
        if not args.model:
            model_name = detect_model(args.endpoint, args.api_key)
            print(f"Auto-detected local MLX model: {model_name}")
        else:
            model_name = args.model

    print(f"Loaded {len(targets)} target venues (of {len(all_venues)} total). Mode={args.mode}, ReferenceDate={args.today}")

    if args.mode in ("deterministic", "all"):
        run_deterministic(all_venues, targets, args, out_dir)
        progress["deterministicDone"] = True
        save_progress(out_dir, progress)

    if args.mode in ("llm", "all"):
        run_llm_audit(targets, args, model_name, progress, out_dir)

    report, report_path, md_path = compile_report(args, model_name, out_dir, len(targets))
    print(f"\nDone! Compiled {report['totalFlags']} unique flag(s):")
    print(f"  JSON report : {report_path}")
    print(f"  Summary MD  : {md_path}")
    print("  By severity :", report["bySeverity"])
    print("  By category :", report["byCategory"])


if __name__ == "__main__":
    main()
