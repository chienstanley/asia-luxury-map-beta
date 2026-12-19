#!/usr/bin/env python3
"""
Asia Luxury Map — Google Places API (New) Japan Dining QA Auditor

Zero external dependencies (Python 3 standard library only).
STRICTLY READ-ONLY: never modifies public/restaurants-database-japan.json.

Uses Google Places API (New) (places.googleapis.com/v1) with explicit minimal
X-Goog-FieldMask headers to cross-check restaurant entries for:
  - Operating status: CLOSED_PERMANENTLY (including movedPlaceId relocations),
    CLOSED_TEMPORARILY, FUTURE_OPENING
  - GPS coordinate drift (Haversine distance in meters)
  - Japanese postal code (XXX-XXXX) mismatches in addresses
  - [Enterprise tier] Official website domain mismatches
  - [Enterprise tier] Weekly closed_days conflicts vs regularOpeningHours

Compliance & ToS notice:
  - Ephemeral local QA tool only; do not bulk-store or republish Google Maps
    Content on non-Google maps. Verify any flagged discrepancies against
    official restaurant websites before editing your dataset.
  - Per Google Maps Platform Terms of Service:
    https://cloud.google.com/maps-platform/terms?utm_campaign=gmp_mcp_codeassist_v1_aistudio
    Only Place IDs (google_place_id) may be stored indefinitely.

Usage examples:
  # 1) Dry-run preview (0 API calls) for the 66 new venues (IDs 10507–10572)
  python3 scripts/places_audit_restaurants.py --min-id 10507 --dry-run

  # 2) Quick 5-venue smoke test (Pro tier: status + GPS + postal code)
  export GOOGLE_MAPS_API_KEY="YOUR_RESTRICTED_KEY"
  python3 scripts/places_audit_restaurants.py --min-id 10507 --limit 5

  # 3) Audit all 66 new venues with Enterprise tier (+ website + closed days)
  python3 scripts/places_audit_restaurants.py --min-id 10507 --tier enterprise

  # 4) Audit the entire 567-venue database (auto-uses Place Details when
  #    google_place_id exists, Text Search otherwise; resumable by default)
  python3 scripts/places_audit_restaurants.py --tier pro
"""

import argparse
import datetime
import json
import math
import os
import re
import ssl
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path.cwd()
DEFAULT_INPUT = ROOT / "public" / "restaurants-database-japan.json"
DEFAULT_OUT_DIR = ROOT / "audit-output-places"

PLACES_BASE = "https://places.googleapis.com/v1"
SOLUTION_ID = "gmp_mcp_codeassist_v1_aistudio"

# Minimal field masks per SKU tier (no spaces allowed in X-Goog-FieldMask).
# Ref: https://developers.google.com/maps/documentation/places/web-service/choose-fields?utm_campaign=gmp_mcp_codeassist_v1_aistudio
PRO_FIELDS = [
    "id",
    "displayName",
    "businessStatus",
    "movedPlaceId",
    "formattedAddress",
    "location",
    "googleMapsUri",
]
ENTERPRISE_EXTRA_FIELDS = [
    "websiteUri",
    "regularOpeningHours",
]

# HTTP status codes that MUST halt immediately without automatic retries.
HALT_HTTP_CODES = {400, 403, 429}
HALT_ERROR_STATUSES = {"RESOURCE_EXHAUSTED", "PERMISSION_DENIED", "INVALID_ARGUMENT"}

POSTAL_RE = re.compile(r"\b(\d{3}-\d{4})\b")
DAY_NAMES = [
    "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
]
DAY_NORM = {
    "mon": "Monday", "monday": "Monday",
    "tue": "Tuesday", "tues": "Tuesday", "tuesday": "Tuesday",
    "wed": "Wednesday", "wednesday": "Wednesday",
    "thu": "Thursday", "thur": "Thursday", "thurs": "Thursday", "thursday": "Thursday",
    "fri": "Friday", "friday": "Friday",
    "sat": "Saturday", "saturday": "Saturday",
    "sun": "Sunday", "sunday": "Sunday",
}
AGGREGATOR_HOSTS = {
    "tabelog.com", "instagram.com", "facebook.com", "x.com", "twitter.com",
    "tablecheck.com", "omakase.in", "pocket-concierge.jp", "ikyu.com",
    "hotpepper.jp", "r.gnavi.co.jp", "line.me",
}


class PlacesApiHaltError(RuntimeError):
    """Raised on HTTP 400/403/429 or API auth/quota errors (never auto-retried)."""

    def __init__(self, status_code: int, api_status: str, message: str):
        super().__init__(f"HTTP {status_code} ({api_status}): {message}")
        self.status_code = status_code
        self.api_status = api_status
        self.message = message


def load_dotenv_key() -> str:
    """Read an API key from environment variables or local .env / .env.local."""
    env_names = ("GOOGLE_MAPS_API_KEY", "GOOGLE_PLACES_API_KEY", "VITE_GOOGLE_MAPS_API_KEY")
    for name in env_names:
        val = os.environ.get(name, "").strip()
        if val and not val.startswith("MY_"):
            return val

    for filename in (".env.local", ".env"):
        path = ROOT / filename
        if not path.exists():
            continue
        try:
            for raw_line in path.read_text(encoding="utf-8").splitlines():
                line = raw_line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                k, v = line.split("=", 1)
                k = k.strip()
                v = v.strip().strip('"').strip("'")
                if k in env_names and v and not v.startswith("MY_"):
                    return v
        except Exception:
            pass
    return ""


def field_mask_for(tier: str, is_search: bool) -> str:
    fields = list(PRO_FIELDS)
    if tier == "enterprise":
        fields.extend(ENTERPRISE_EXTRA_FIELDS)
    if is_search:
        return ",".join(f"places.{f}" for f in fields)
    return ",".join(fields)


def haversine_m(lat1: float, lng1: float, lat2: float, lng2: float) -> float:
    r = 6371000.0
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp = math.radians(lat2 - lat1)
    dl = math.radians(lng2 - lng1)
    a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * r * math.atan2(math.sqrt(a), math.sqrt(1 - a))


def normalize_host(url: str) -> str:
    if not url:
        return ""
    try:
        parsed = urllib.parse.urlparse(url.strip())
        host = (parsed.hostname or "").lower()
        if host.startswith("www."):
            host = host[4:]
        return host
    except Exception:
        return ""


def root_domain(host: str) -> str:
    if not host:
        return ""
    parts = host.split(".")
    if len(parts) >= 3 and parts[-1] == "jp" and parts[-2] in ("co", "ne", "or", "go", "ac", "gr"):
        return ".".join(parts[-3:])
    if len(parts) >= 2:
        return ".".join(parts[-2:])
    return host


def name_tokens(text: str) -> set:
    if not text:
        return set()
    cleaned = re.sub(r"[^0-9a-zA-Z\u3040-\u30ff\u4e00-\u9fff]+", " ", text.lower())
    return {t for t in cleaned.split() if len(t) >= 2}


def name_similarity(venue: dict, candidate_name: str) -> float:
    if not candidate_name:
        return 0.0
    cand_lower = candidate_name.lower()
    cand_tokens = name_tokens(candidate_name)
    best = 0.0
    for field in ("name", "japanese_name", "nameZh"):
        raw = str(venue.get(field) or "").strip()
        if not raw:
            continue
        raw_lower = raw.lower()
        if raw_lower in cand_lower or cand_lower in raw_lower:
            return 1.0
        vt = name_tokens(raw)
        if vt and cand_tokens:
            overlap = len(vt & cand_tokens) / max(1, min(len(vt), len(cand_tokens)))
            if overlap > best:
                best = overlap
    return best


def build_text_query(venue: dict) -> str:
    if venue.get("places_search_query"):
        return str(venue["places_search_query"]).strip()
    parts = []
    primary = venue.get("japanese_name") or venue.get("name") or ""
    if primary:
        parts.append(str(primary).strip())
    # Add English name if Japanese name is very short or generic
    if venue.get("name") and venue.get("japanese_name"):
        if len(str(venue["japanese_name"]).strip()) <= 3:
            parts.append(str(venue["name"]).strip())
    for k in ("neighborhood", "city", "prefecture"):
        v = str(venue.get(k) or "").strip()
        if v and v.lower() not in " ".join(parts).lower():
            parts.append(v)
    return " ".join(parts)


def api_request(url: str, method: str, api_key: str, field_mask: str, payload: dict = None) -> dict:
    headers = {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": api_key,
        "X-Goog-FieldMask": field_mask,
        "X-Goog-Maps-Solution-ID": SOLUTION_ID,
    }
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    ctx = ssl.create_default_context()

    try:
        with urllib.request.urlopen(req, timeout=20, context=ctx) as resp:
            body = resp.read().decode("utf-8")
            return json.loads(body) if body else {}
    except urllib.error.HTTPError as e:
        raw_err = ""
        try:
            raw_err = e.read().decode("utf-8", errors="replace")
        except Exception:
            pass
        api_status = ""
        err_msg = raw_err[:300]
        try:
            parsed = json.loads(raw_err)
            err_obj = parsed.get("error", {})
            api_status = str(err_obj.get("status", ""))
            err_msg = str(err_obj.get("message", err_msg))
        except Exception:
            pass

        if e.code in HALT_HTTP_CODES or api_status in HALT_ERROR_STATUSES:
            raise PlacesApiHaltError(e.code, api_status or f"HTTP_{e.code}", err_msg) from e
        raise RuntimeError(f"HTTP {e.code} ({api_status}): {err_msg}") from e


def fetch_place_details(place_id: str, api_key: str, tier: str) -> dict:
    encoded_id = urllib.parse.quote(place_id, safe="")
    url = f"{PLACES_BASE}/places/{encoded_id}?languageCode=en&regionCode=JP"
    return api_request(url, "GET", api_key, field_mask_for(tier, is_search=False))


def search_place_by_text(venue: dict, api_key: str, tier: str) -> list:
    url = f"{PLACES_BASE}/places:searchText"
    body = {
        "textQuery": build_text_query(venue),
        "languageCode": "en",
        "regionCode": "JP",
        "pageSize": 3,
    }
    lat, lng = venue.get("lat"), venue.get("lng")
    if isinstance(lat, (int, float)) and isinstance(lng, (int, float)):
        body["locationBias"] = {
            "circle": {
                "center": {"latitude": float(lat), "longitude": float(lng)},
                "radius": 2000.0,
            }
        }
    resp = api_request(url, "POST", api_key, field_mask_for(tier, is_search=True), payload=body)
    return resp.get("places") or []


def pick_best_candidate(venue: dict, candidates: list):
    if not candidates:
        return None, None, 0.0
    vlat, vlng = venue.get("lat"), venue.get("lng")
    best = None
    best_score = -1e9
    best_dist = None
    best_sim = 0.0

    for c in candidates:
        cname = ((c.get("displayName") or {}).get("text") or "").strip()
        loc = c.get("location") or {}
        clat, clng = loc.get("latitude"), loc.get("longitude")
        dist = None
        if (
            isinstance(vlat, (int, float))
            and isinstance(vlng, (int, float))
            and isinstance(clat, (int, float))
            and isinstance(clng, (int, float))
        ):
            dist = haversine_m(vlat, vlng, clat, clng)
        sim = name_similarity(venue, cname)

        # Combine proximity and name similarity so multi-branch chains match the right branch.
        dist_penalty = (dist / 1000.0) if dist is not None else 5.0
        score = sim * 3.0 - min(dist_penalty, 10.0)
        if score > best_score:
            best_score = score
            best = c
            best_dist = dist
            best_sim = sim
    return best, best_dist, best_sim


def parse_closed_days_from_places(regular_hours: dict):
    descs = (regular_hours or {}).get("weekdayDescriptions") or []
    if not descs:
        return None
    closed = []
    for line in descs:
        if ":" not in line:
            continue
        day_part, hours_part = line.split(":", 1)
        day_norm = DAY_NORM.get(day_part.strip().lower())
        if day_norm and hours_part.strip().lower() == "closed":
            closed.append(day_norm)
    return closed


def normalize_dataset_closed_days(closed_days) -> tuple:
    if not closed_days:
        return set(), False
    days = set()
    is_irregular = False
    for entry in closed_days:
        raw = str(entry or "").strip().lower()
        if not raw or raw == "none":
            continue
        if any(tok in raw for tok in ("irregular", "varies", "vary", "check", "holiday", "seasonal")):
            is_irregular = True
            continue
        for token in re.split(r"[,/&]+|\band\b", raw):
            t = token.strip().rstrip("s")
            if t in DAY_NORM:
                days.add(DAY_NORM[t])
            elif token.strip() in DAY_NORM:
                days.add(DAY_NORM[token.strip()])
    return days, is_irregular


def audit_venue_against_place(venue: dict, place: dict, lookup_method: str, sim: float, args) -> list:
    flags = []
    rid = venue.get("id")
    rname = venue.get("name", f"#{rid}")

    if not place:
        flags.append({
            "source": "places_api_new",
            "restaurantId": rid,
            "restaurantName": rname,
            "field": "google_place_id",
            "category": "place_match",
            "severity": "high",
            "lookupMethod": lookup_method,
            "currentValue": venue.get("google_place_id") or build_text_query(venue),
            "issue": "No matching place returned by Google Places API (New).",
            "suggestedAction": "Verify venue name, address, and operating status on its official website.",
        })
        return flags

    p_name = ((place.get("displayName") or {}).get("text") or "").strip()
    p_status = place.get("businessStatus") or ""
    p_moved_id = place.get("movedPlaceId") or ""
    p_addr = place.get("formattedAddress") or ""
    p_loc = place.get("location") or {}
    p_lat, p_lng = p_loc.get("latitude"), p_loc.get("longitude")
    p_uri = place.get("googleMapsUri") or ""

    dist_m = None
    if (
        isinstance(venue.get("lat"), (int, float))
        and isinstance(venue.get("lng"), (int, float))
        and isinstance(p_lat, (int, float))
        and isinstance(p_lng, (int, float))
    ):
        dist_m = haversine_m(venue["lat"], venue["lng"], p_lat, p_lng)

    # 1. Low-confidence match check (Text Search only)
    if lookup_method == "text_search" and dist_m is not None and dist_m > 2000 and sim < 0.35:
        flags.append({
            "source": "places_api_new",
            "restaurantId": rid,
            "restaurantName": rname,
            "field": "google_place_id",
            "category": "place_match",
            "severity": "high",
            "lookupMethod": lookup_method,
            "currentValue": f"{rname} ({venue.get('lat')}, {venue.get('lng')})",
            "issue": f"Best Places match '{p_name}' is {round(dist_m)} m away with low name similarity ({sim:.2f}).",
            "suggestedAction": f"Manually confirm correct branch or closure (Maps link: {p_uri}).",
        })
        return flags

    # 2. Operating status check
    if p_status == "CLOSED_PERMANENTLY":
        reloc = f" (Google indicates relocation → movedPlaceId={p_moved_id})" if p_moved_id else ""
        flags.append({
            "source": "places_api_new",
            "restaurantId": rid,
            "restaurantName": rname,
            "field": "business_status",
            "category": "closure_or_status",
            "severity": "high",
            "lookupMethod": lookup_method,
            "currentValue": "active in dataset",
            "issue": f"Google Places reports CLOSED_PERMANENTLY for '{p_name}'{reloc}.",
            "suggestedAction": f"Verify on official site/Tabelog and remove or update relocation (Maps link: {p_uri}).",
        })
    elif p_status == "CLOSED_TEMPORARILY":
        flags.append({
            "source": "places_api_new",
            "restaurantId": rid,
            "restaurantName": rname,
            "field": "business_status",
            "category": "closure_or_status",
            "severity": "high",
            "lookupMethod": lookup_method,
            "currentValue": "active in dataset",
            "issue": f"Google Places reports CLOSED_TEMPORARILY for '{p_name}'.",
            "suggestedAction": f"Check official website for renovation/seasonal reopening date (Maps link: {p_uri}).",
        })
    elif p_status == "FUTURE_OPENING":
        flags.append({
            "source": "places_api_new",
            "restaurantId": rid,
            "restaurantName": rname,
            "field": "business_status",
            "category": "closure_or_status",
            "severity": "medium",
            "lookupMethod": lookup_method,
            "currentValue": "active in dataset",
            "issue": f"Google Places reports FUTURE_OPENING for '{p_name}'.",
            "suggestedAction": "Confirm opening date on official website.",
        })

    # 3. GPS coordinate drift check
    if dist_m is not None and dist_m >= args.max_drift_m:
        sev = "high" if dist_m >= args.high_drift_m else "medium"
        flags.append({
            "source": "places_api_new",
            "restaurantId": rid,
            "restaurantName": rname,
            "field": "lat,lng",
            "category": "coordinate_drift",
            "severity": sev,
            "lookupMethod": lookup_method,
            "currentValue": f"{venue.get('lat')}, {venue.get('lng')}",
            "issue": f"Dataset pin is {round(dist_m)} m from matched place '{p_name}'.",
            "suggestedAction": f"Verify building entrance coordinates against official address (Maps link: {p_uri}).",
        })

    # 4. Japanese postal code mismatch check (XXX-XXXX)
    our_postal = POSTAL_RE.search(str(venue.get("address") or ""))
    gp_postal = POSTAL_RE.search(p_addr)
    if our_postal and gp_postal and our_postal.group(1) != gp_postal.group(1):
        flags.append({
            "source": "places_api_new",
            "restaurantId": rid,
            "restaurantName": rname,
            "field": "address",
            "category": "address_mismatch",
            "severity": "medium",
            "lookupMethod": lookup_method,
            "currentValue": str(venue.get("address") or "")[:120],
            "issue": f"Postal code {our_postal.group(1)} disagrees with Places postal code {gp_postal.group(1)} for '{p_name}'.",
            "suggestedAction": "Confirm exact street address and postal code on official website.",
        })

    # 5. Enterprise-tier checks: website & weekly closed days
    if args.tier == "enterprise":
        gp_web = place.get("websiteUri") or ""
        our_web = venue.get("website") or ""
        if gp_web and our_web:
            our_host = normalize_host(our_web)
            gp_host = normalize_host(gp_web)
            our_root = root_domain(our_host)
            gp_root = root_domain(gp_host)
            if our_root and gp_root and our_root != gp_root:
                is_agg = our_root in AGGREGATOR_HOSTS or gp_root in AGGREGATOR_HOSTS
                flags.append({
                    "source": "places_api_new",
                    "restaurantId": rid,
                    "restaurantName": rname,
                    "field": "website",
                    "category": "website_mismatch",
                    "severity": "low" if is_agg else "medium",
                    "lookupMethod": lookup_method,
                    "currentValue": our_web,
                    "issue": f"Dataset website domain ({our_host}) differs from Google Places website domain ({gp_host}).",
                    "suggestedAction": "Verify official website URL directly in browser.",
                })

        gp_closed = parse_closed_days_from_places(place.get("regularOpeningHours"))
        if gp_closed is not None:
            our_days, is_irregular = normalize_dataset_closed_days(venue.get("closed_days"))
            gp_days = set(gp_closed)
            if not is_irregular and gp_days != our_days:
                # Ignore minor empty-vs-None differences; flag real weekday disagreements.
                gp_label = ", ".join(sorted(gp_days, key=DAY_NAMES.index)) if gp_days else "Open daily"
                our_label = ", ".join(sorted(our_days, key=DAY_NAMES.index)) if our_days else "Open daily"
                flags.append({
                    "source": "places_api_new",
                    "restaurantId": rid,
                    "restaurantName": rname,
                    "field": "closed_days",
                    "category": "hours_mismatch",
                    "severity": "medium",
                    "lookupMethod": lookup_method,
                    "currentValue": json.dumps(venue.get("closed_days") or []),
                    "issue": f"Dataset closed_days ({our_label}) disagrees with Places weekly hours ({gp_label}).",
                    "suggestedAction": "Confirm current weekly closed days on official website or booking page.",
                })

    return flags


def ensure_out_dir(out_dir: Path, reset: bool):
    out_dir.mkdir(parents=True, exist_ok=True)
    if reset:
        for name in (
            "flags.jsonl", "progress.json", "audit-report.json",
            "audit-summary.md", "discovered-place-ids.json",
        ):
            p = out_dir / name
            if p.exists():
                p.unlink()


def load_json_file(path: Path, default):
    if not path.exists():
        return default
    return json.loads(path.read_text(encoding="utf-8"))


def save_json_file(path: Path, obj):
    path.write_text(json.dumps(obj, ensure_ascii=False, indent=2), encoding="utf-8")


def append_flags(out_dir: Path, flags: list):
    if not flags:
        return
    with (out_dir / "flags.jsonl").open("a", encoding="utf-8") as fh:
        for f in flags:
            fh.write(json.dumps(f, ensure_ascii=False) + "\n")


def compile_report(args, out_dir: Path, audited_count: int, halted_reason: str = ""):
    jsonl = out_dir / "flags.jsonl"
    flags = []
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
        key = (f.get("restaurantId"), f.get("field"), f.get("category"), f.get("issue"))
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
        "api": "Google Places API (New)",
        "tier": args.tier,
        "auditedCount": audited_count,
        "haltedEarly": bool(halted_reason),
        "haltedReason": halted_reason,
        "totalFlags": len(deduped),
        "bySeverity": by_sev,
        "byCategory": by_cat,
        "flags": deduped,
    }
    report_path = out_dir / "audit-report.json"
    save_json_file(report_path, report)

    md_lines = [
        "# Japan Dining — Google Places API (New) QA Audit Summary",
        "",
        f"- **Generated:** {report['generatedAt']}",
        f"- **Tier:** `{args.tier}`",
        f"- **Venues Audited:** {audited_count}",
        f"- **Total Flags:** {len(deduped)} (High: {by_sev['high']}, Medium: {by_sev['medium']}, Low: {by_sev['low']})",
    ]
    if halted_reason:
        md_lines.append(f"- **Halted Early:** {halted_reason} *(progress saved — rerun without `--reset` to resume)*")
    md_lines.extend([
        "",
        "> *Ephemeral QA report. Verify flagged venues against official restaurant websites before updating your dataset. Usage is subject to the Google Maps Platform Terms of Service (https://cloud.google.com/maps-platform/terms?utm_campaign=gmp_mcp_codeassist_v1_aistudio).*",
        "",
    ])
    for f in deduped:
        md_lines.append(
            f"- **[{str(f.get('severity', 'medium')).upper()}] #{f.get('restaurantId')} {f.get('restaurantName')}** "
            f"`{f.get('field')}` ({f.get('category')}): {f.get('issue')} "
            f"→ *Action:* {f.get('suggestedAction') or ''}"
        )

    md_path = out_dir / "audit-summary.md"
    md_path.write_text("\n".join(md_lines) + "\n", encoding="utf-8")
    return report, report_path, md_path


def main():
    parser = argparse.ArgumentParser(
        description="Asia Luxury Map — Google Places API (New) Japan Dining QA Auditor"
    )
    parser.add_argument("--input", default=str(DEFAULT_INPUT))
    parser.add_argument("--out-dir", default=str(DEFAULT_OUT_DIR))
    parser.add_argument("--api-key", default="", help="Override env GOOGLE_MAPS_API_KEY / GOOGLE_PLACES_API_KEY")
    parser.add_argument(
        "--tier",
        choices=["pro", "enterprise"],
        default="pro",
        help="pro = status + GPS + postal code (lower cost); enterprise = + website + closed days",
    )
    parser.add_argument("--min-id", type=int, default=0, help="Only audit venues with id >= min-id (e.g. 10507)")
    parser.add_argument("--max-id", type=int, default=999999999)
    parser.add_argument("--ids", default=None, help="Comma-separated specific restaurant IDs")
    parser.add_argument("--missing-place-id", action="store_true", help="Only audit venues without google_place_id")
    parser.add_argument("--limit", type=int, default=None, help="Limit number of venues (great for smoke tests)")
    parser.add_argument("--force-search", action="store_true", help="Always use Text Search even if google_place_id exists")
    parser.add_argument("--max-drift-m", type=float, default=200.0, help="Flag GPS drift >= N meters (default: 200)")
    parser.add_argument("--high-drift-m", type=float, default=800.0, help="Escalate GPS drift to HIGH >= N meters (default: 800)")
    parser.add_argument("--delay", type=float, default=0.15, help="Seconds between API requests (default: 0.15)")
    parser.add_argument("--dry-run", action="store_true", help="Preview endpoints, field masks, and call counts without calling the API")
    parser.add_argument("--reset", action="store_true", help="Clear saved progress and start fresh")
    args = parser.parse_args()

    all_venues = json.loads(Path(args.input).read_text(encoding="utf-8"))
    targets = [r for r in all_venues if args.min_id <= r.get("id", 0) <= args.max_id]
    if args.ids:
        wanted = {int(x.strip()) for x in args.ids.split(",") if x.strip()}
        targets = [r for r in targets if r.get("id") in wanted]
    if args.missing_place_id:
        targets = [r for r in targets if not r.get("google_place_id")]
    if args.limit:
        targets = targets[: args.limit]

    details_count = sum(1 for r in targets if r.get("google_place_id") and not args.force_search)
    search_count = len(targets) - details_count

    print(
        f"Loaded {len(targets)} target venues (of {len(all_venues)} total). "
        f"Tier={args.tier} | Place Details: {details_count}, Text Search: {search_count}"
    )

    if args.dry_run:
        print("\n[DRY RUN] No API calls will be made.")
        print("  Place Details FieldMask :", field_mask_for(args.tier, is_search=False))
        print("  Text Search FieldMask   :", field_mask_for(args.tier, is_search=True))
        print("  Attribution Header      :", f"X-Goog-Maps-Solution-ID: {SOLUTION_ID}")
        print("\nSample lookups (first 5):")
        for r in targets[:5]:
            pid = r.get("google_place_id")
            if pid and not args.force_search:
                print(f"  #{r['id']} {r['name']} -> GET /v1/places/{pid}")
            else:
                print(f"  #{r['id']} {r['name']} -> POST /v1/places:searchText query={build_text_query(r)!r}")
        return

    api_key = args.api_key.strip() or load_dotenv_key()
    if not api_key:
        print(
            "ERROR: Missing Google Maps Platform API key.\n"
            "Set GOOGLE_MAPS_API_KEY (or GOOGLE_PLACES_API_KEY / VITE_GOOGLE_MAPS_API_KEY) "
            "in your environment or pass --api-key.",
            file=sys.stderr,
        )
        sys.exit(2)

    out_dir = Path(args.out_dir)
    ensure_out_dir(out_dir, args.reset)
    progress = load_json_file(out_dir / "progress.json", {"done": []})
    discovered_ids = load_json_file(out_dir / "discovered-place-ids.json", {})
    done_set = set(progress.get("done", []))

    remaining = [r for r in targets if r.get("id") not in done_set]
    print(f"Remaining to audit: {len(remaining)} ({len(targets) - len(remaining)} already completed)")

    halted_reason = ""
    for idx, venue in enumerate(remaining, 1):
        rid = venue.get("id")
        rname = venue.get("name", f"#{rid}")
        pid = venue.get("google_place_id") if not args.force_search else None
        lookup_method = "place_details" if pid else "text_search"
        print(f"  [{idx}/{len(remaining)}] #{rid} {rname} ({lookup_method})...", end=" ", flush=True)

        try:
            if pid:
                place = fetch_place_details(pid, api_key, args.tier)
                sim = 1.0
            else:
                candidates = search_place_by_text(venue, api_key, args.tier)
                place, _, sim = pick_best_candidate(venue, candidates)
                if place and place.get("id"):
                    discovered_ids[str(rid)] = place["id"]
                    save_json_file(out_dir / "discovered-place-ids.json", discovered_ids)

            v_flags = audit_venue_against_place(venue, place, lookup_method, sim, args)
            append_flags(out_dir, v_flags)
            done_set.add(rid)
            progress["done"] = sorted(done_set)
            save_json_file(out_dir / "progress.json", progress)
            print(f"{len(v_flags)} flag(s)")
        except PlacesApiHaltError as e:
            # Strict guardrail: NEVER auto-retry 400 / 403 / 429.
            halted_reason = str(e)
            print(f"HALTED ({e.status_code} {e.api_status})")
            print(f"\nStopped immediately (no automatic retry): {halted_reason}", file=sys.stderr)
            print("Progress has been saved. Fix API key/billing/quota and rerun to resume.", file=sys.stderr)
            break
        except Exception as e:
            # Non-auth transient error: log as flag and continue without retrying in a loop.
            err_flag = [{
                "source": "places_api_new",
                "restaurantId": rid,
                "restaurantName": rname,
                "field": "api_lookup",
                "category": "lookup_error",
                "severity": "low",
                "lookupMethod": lookup_method,
                "currentValue": pid or build_text_query(venue),
                "issue": f"Lookup error: {str(e)[:200]}",
                "suggestedAction": "Retry this specific ID later with --ids.",
            }]
            append_flags(out_dir, err_flag)
            print(f"ERROR ({str(e)[:80]})")

        if args.delay > 0 and idx < len(remaining):
            time.sleep(args.delay)

    audited_total = sum(1 for r in targets if r.get("id") in done_set)
    report, report_path, md_path = compile_report(args, out_dir, audited_total, halted_reason)

    print(f"\nDone! Compiled {report['totalFlags']} unique flag(s):")
    print(f"  JSON report : {report_path}")
    print(f"  Summary MD  : {md_path}")
    if discovered_ids:
        print(f"  Place IDs   : {out_dir / 'discovered-place-ids.json'} ({len(discovered_ids)} IDs)")
    print("  By severity :", report["bySeverity"])
    print("  By category :", report["byCategory"])

    if halted_reason:
        sys.exit(1)


if __name__ == "__main__":
    main()
