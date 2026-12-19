#!/usr/bin/env python3
"""
Asia Luxury Map — Google Places API (New) Hotels & Resorts QA Auditor

Zero external dependencies (Python 3 standard library only).
STRICTLY READ-ONLY: never modifies public/hotels-database.json or public/data.js.

Uses Google Places API (New) (places.googleapis.com/v1) with explicit minimal
X-Goog-FieldMask headers to cross-check hotel/ryokan/resort entries for:
  - Operating status: CLOSED_PERMANENTLY (including movedPlaceId relocations),
    CLOSED_TEMPORARILY, FUTURE_OPENING (cross-checked against openYear)
  - Potential hotel rebrands / name changes
  - GPS coordinate drift (Haversine distance in meters)
  - Japanese postal code (XXX-XXXX) mismatches in addresses
  - [Enterprise tier] Official website domain mismatches

Compliance & ToS notice:
  - Ephemeral local QA tool only; do not bulk-store or republish Google Maps
    Content on non-Google maps. Verify any flagged discrepancies against
    official hotel websites before editing your dataset.
  - Per Google Maps Platform Terms of Service:
    https://cloud.google.com/maps-platform/terms?utm_campaign=gmp_mcp_codeassist_v1_aistudio
    Only Place IDs (google_place_id) may be stored indefinitely.
  - Properties in Google Maps Platform Prohibited Territories (e.g. Vietnam,
    China) are automatically skipped per:
    https://cloud.google.com/maps-platform/terms/maps-prohibited-territories?utm_campaign=gmp_mcp_codeassist_v1_aistudio

Usage examples:
  # 1) Dry-run preview (0 API calls) for all eligible hotels
  python3 scripts/places_audit_hotels.py --tier enterprise --dry-run

  # 2) Quick 5-hotel smoke test
  export GOOGLE_MAPS_API_KEY="YOUR_RESTRICTED_KEY"
  python3 scripts/places_audit_hotels.py --tier enterprise --limit 5 --reset

  # 3) Audit only hotels missing google_place_id (resumable by default)
  python3 scripts/places_audit_hotels.py --missing-place-id --tier enterprise --reset

  # 4) Audit a specific country (e.g. Japan only)
  python3 scripts/places_audit_hotels.py --country Japan --tier enterprise --reset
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
DEFAULT_INPUT = ROOT / "public" / "hotels-database.json"
DEFAULT_OUT_DIR = ROOT / "audit-output-places-hotels"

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
]

# HTTP status codes that MUST halt immediately without automatic retries.
HALT_HTTP_CODES = {400, 403, 429}
HALT_ERROR_STATUSES = {"RESOURCE_EXHAUSTED", "PERMISSION_DENIED", "INVALID_ARGUMENT"}

# Google Maps Platform Prohibited Territories — automatically skipped for ToS compliance.
# Ref: https://cloud.google.com/maps-platform/terms/maps-prohibited-territories?utm_campaign=gmp_mcp_codeassist_v1_aistudio
PROHIBITED_COUNTRIES = {
    "china",
    "vietnam",
    "north korea",
    "iran",
    "syria",
    "cuba",
    "crimea",
}

COUNTRY_TO_REGION = {
    "Japan": "JP",
    "Thailand": "TH",
    "Singapore": "SG",
    "South Korea": "KR",
    "Indonesia": "ID",
    "Taiwan": "TW",
    "Malaysia": "MY",
    "Philippines": "PH",
    "Cambodia": "KH",
    "Laos": "LA",
    "Bhutan": "BT",
}

POSTAL_JP_RE = re.compile(r"\b(\d{3}-\d{4})\b")

# Known multi-brand luxury hospitality portal root domains (to reduce noisy low-severity flags)
CHAIN_PORTAL_DOMAINS = {
    "marriott.com", "ritzcarlton.com", "editionhotels.com", "stregis.com",
    "luxurycollection.com", "whotels.com", "jwmarriott.com",
    "hilton.com", "waldorfastoria.com", "conradhotels.com", "lxrhotels.com",
    "hyatt.com", "parkhyatt.com", "andaz.com", "alilahotels.com",
    "ihg.com", "sixsenses.com", "regenthotels.com", "kimptonhotels.com", "intercontinental.com",
    "accor.com", "all.accor.com", "raffles.com", "fairmont.com", "banyantree.com", "sofitel.com",
    "fourseasons.com", "aman.com", "mandarinoriental.com", "rosewoodhotels.com",
    "peninsula.com", "shangri-la.com", "capellahotels.com", "belmond.com",
    "bulgarihotels.com", "hoshinoresorts.com", "hoshinoya.com", "kempinski.com",
    "slh.com", "lhw.com", "relaischateaux.com", "tablethotels.com",
}

OTA_HOSTS = {
    "booking.com", "agoda.com", "expedia.com", "tripadvisor.com", "hotels.com",
    "ikyu.com", "relux.jp", "rakuten.co.jp", "jalan.net", "instagram.com", "facebook.com",
}

GENERIC_HOTEL_WORDS = {
    "the", "hotel", "resort", "resorts", "spa", "and", "by", "at", "of", "in",
    "ryokan", "onsen", "villas", "villa", "suites", "luxury", "collection",
    "grand", "palace", "tokyo", "kyoto", "osaka", "bangkok", "singapore", "seoul",
    "bali", "phuket", "taipei", "manila", "kuala", "lumpur",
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
    if len(parts) >= 3 and parts[-1] in ("jp", "th", "sg", "kr", "id", "tw", "my", "ph", "uk", "au") and parts[-2] in ("co", "ne", "or", "go", "ac", "com"):
        return ".".join(parts[-3:])
    if len(parts) >= 2:
        return ".".join(parts[-2:])
    return host


def name_tokens(text: str, drop_generic: bool = False) -> set:
    if not text:
        return set()
    cleaned = re.sub(r"[^0-9a-zA-Z\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af\u0e00-\u0e7f]+", " ", text.lower())
    toks = {t for t in cleaned.split() if len(t) >= 2}
    if drop_generic:
        filtered = {t for t in toks if t not in GENERIC_HOTEL_WORDS}
        if filtered:
            return filtered
    return toks


def name_similarity(hotel: dict, candidate_name: str) -> float:
    if not candidate_name:
        return 0.0
    cand_lower = candidate_name.lower()
    cand_tokens = name_tokens(candidate_name)
    cand_distinct = name_tokens(candidate_name, drop_generic=True)
    best = 0.0
    for field in ("name", "local_name", "nameZh"):
        raw = str(hotel.get(field) or "").strip()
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
        vd = name_tokens(raw, drop_generic=True)
        if vd and cand_distinct:
            d_overlap = len(vd & cand_distinct) / max(1, min(len(vd), len(cand_distinct)))
            if d_overlap > best:
                best = d_overlap
    return best


def build_text_query(hotel: dict) -> str:
    parts = []
    name = str(hotel.get("name") or "").strip()
    local_name = str(hotel.get("local_name") or "").strip()
    city = str(hotel.get("city") or "").strip()
    country = str(hotel.get("country") or "").strip()

    if name:
        parts.append(name)
    # Include local name for Japan/Korea/Taiwan ryokans & independent properties to aid exact matching
    if local_name and country in ("Japan", "South Korea", "Taiwan") and local_name.lower() not in name.lower():
        if hotel.get("type") == "ryokan" or len(name) <= 14:
            parts.append(local_name)
    if city and city.lower() not in " ".join(parts).lower():
        parts.append(city)
    if country and country.lower() not in " ".join(parts).lower():
        parts.append(country)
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


def fetch_place_details(place_id: str, country: str, api_key: str, tier: str) -> dict:
    encoded_id = urllib.parse.quote(place_id, safe="")
    region_code = COUNTRY_TO_REGION.get(country, "")
    region_qs = f"&regionCode={region_code}" if region_code else ""
    url = f"{PLACES_BASE}/places/{encoded_id}?languageCode=en{region_qs}"
    return api_request(url, "GET", api_key, field_mask_for(tier, is_search=False))


def search_place_by_text(hotel: dict, api_key: str, tier: str) -> list:
    url = f"{PLACES_BASE}/places:searchText"
    body = {
        "textQuery": build_text_query(hotel),
        "includedType": "lodging",
        "languageCode": "en",
        "pageSize": 5,
    }
    region_code = COUNTRY_TO_REGION.get(hotel.get("country", ""), "")
    if region_code:
        body["regionCode"] = region_code

    lat, lng = hotel.get("lat"), hotel.get("lng")
    if isinstance(lat, (int, float)) and isinstance(lng, (int, float)):
        body["locationBias"] = {
            "circle": {
                "center": {"latitude": float(lat), "longitude": float(lng)},
                "radius": 3000.0,
            }
        }
    resp = api_request(url, "POST", api_key, field_mask_for(tier, is_search=True), payload=body)
    return resp.get("places") or []


def pick_best_candidate(hotel: dict, candidates: list):
    if not candidates:
        return None, None, 0.0
    hlat, hlng = hotel.get("lat"), hotel.get("lng")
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
            isinstance(hlat, (int, float))
            and isinstance(hlng, (int, float))
            and isinstance(clat, (int, float))
            and isinstance(clng, (int, float))
        ):
            dist = haversine_m(hlat, hlng, clat, clng)
        sim = name_similarity(hotel, cname)

        dist_penalty = (dist / 1500.0) if dist is not None else 5.0
        score = sim * 3.5 - min(dist_penalty, 10.0)
        if score > best_score:
            best_score = score
            best = c
            best_dist = dist
            best_sim = sim
    return best, best_dist, best_sim


def audit_hotel_against_place(hotel: dict, place: dict, lookup_method: str, sim: float, args) -> list:
    flags = []
    hid = hotel.get("id")
    hname = hotel.get("name", f"#{hid}")
    country = hotel.get("country", "")
    open_year = hotel.get("openYear")

    if not place:
        flags.append({
            "source": "places_api_new",
            "propertyId": hid,
            "hotelName": hname,
            "country": country,
            "field": "google_place_id",
            "category": "place_match",
            "severity": "high",
            "lookupMethod": lookup_method,
            "currentValue": hotel.get("google_place_id") or build_text_query(hotel),
            "issue": "No matching place returned by Google Places API (New).",
            "suggestedAction": "Verify hotel name, opening status, and address on official website.",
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
        isinstance(hotel.get("lat"), (int, float))
        and isinstance(hotel.get("lng"), (int, float))
        and isinstance(p_lat, (int, float))
        and isinstance(p_lng, (int, float))
    ):
        dist_m = haversine_m(hotel["lat"], hotel["lng"], p_lat, p_lng)

    # 1. Low-confidence match check (Text Search only)
    if lookup_method == "text_search" and dist_m is not None and dist_m > 3000 and sim < 0.35:
        flags.append({
            "source": "places_api_new",
            "propertyId": hid,
            "hotelName": hname,
            "country": country,
            "field": "google_place_id",
            "category": "place_match",
            "severity": "high",
            "lookupMethod": lookup_method,
            "currentValue": f"{hname} ({hotel.get('lat')}, {hotel.get('lng')})",
            "issue": f"Best Places match '{p_name}' is {round(dist_m)} m away with low name similarity ({sim:.2f}).",
            "suggestedAction": f"Manually confirm correct property or closure/rebrand (Maps link: {p_uri}).",
        })
        return flags

    # 2. Operating status check
    if p_status == "CLOSED_PERMANENTLY":
        reloc = f" (Google indicates relocation -> movedPlaceId={p_moved_id})" if p_moved_id else ""
        flags.append({
            "source": "places_api_new",
            "propertyId": hid,
            "hotelName": hname,
            "country": country,
            "field": "business_status",
            "category": "closure_or_status",
            "severity": "high",
            "lookupMethod": lookup_method,
            "currentValue": f"active in dataset (openYear={open_year})",
            "issue": f"Google Places reports CLOSED_PERMANENTLY for '{p_name}'{reloc}.",
            "suggestedAction": f"Verify on official website for closure or rebrand (Maps link: {p_uri}).",
        })
    elif p_status == "CLOSED_TEMPORARILY":
        flags.append({
            "source": "places_api_new",
            "propertyId": hid,
            "hotelName": hname,
            "country": country,
            "field": "business_status",
            "category": "closure_or_status",
            "severity": "high",
            "lookupMethod": lookup_method,
            "currentValue": f"active in dataset (openYear={open_year})",
            "issue": f"Google Places reports CLOSED_TEMPORARILY for '{p_name}'.",
            "suggestedAction": f"Check official website for renovation or seasonal reopening date (Maps link: {p_uri}).",
        })
    elif p_status == "FUTURE_OPENING":
        is_future_expected = isinstance(open_year, int) and open_year >= 2026
        flags.append({
            "source": "places_api_new",
            "propertyId": hid,
            "hotelName": hname,
            "country": country,
            "field": "openYear",
            "category": "closure_or_status",
            "severity": "low" if is_future_expected else "medium",
            "lookupMethod": lookup_method,
            "currentValue": f"openYear={open_year}",
            "issue": f"Google Places reports FUTURE_OPENING for '{p_name}'.",
            "suggestedAction": f"Confirm current opening date on official website (Maps link: {p_uri}).",
        })

    # 3. Potential rebrand / name mismatch (matched very close by, but name looks quite different)
    if dist_m is not None and dist_m < 400 and sim < 0.30 and p_name:
        flags.append({
            "source": "places_api_new",
            "propertyId": hid,
            "hotelName": hname,
            "country": country,
            "field": "name",
            "category": "possible_rebrand",
            "severity": "medium",
            "lookupMethod": lookup_method,
            "currentValue": hname,
            "issue": f"Nearby place ({round(dist_m)} m) has different display name '{p_name}' (similarity {sim:.2f}).",
            "suggestedAction": f"Verify whether property rebranded or matched an adjacent venue (Maps link: {p_uri}).",
        })

    # 4. GPS coordinate drift check
    if dist_m is not None and dist_m >= args.max_drift_m:
        sev = "high" if dist_m >= args.high_drift_m else "medium"
        flags.append({
            "source": "places_api_new",
            "propertyId": hid,
            "hotelName": hname,
            "country": country,
            "field": "lat,lng",
            "category": "coordinate_drift",
            "severity": sev,
            "lookupMethod": lookup_method,
            "currentValue": f"{hotel.get('lat')}, {hotel.get('lng')}",
            "issue": f"Dataset pin is {round(dist_m)} m from matched place '{p_name}'.",
            "suggestedAction": f"Verify property coordinates against official address (Maps link: {p_uri}).",
        })

    # 5. Japanese postal code mismatch check (XXX-XXXX)
    if country == "Japan":
        addr_blob = f"{hotel.get('address') or ''} {hotel.get('address_local') or ''}"
        our_postal = POSTAL_JP_RE.search(addr_blob)
        gp_postal = POSTAL_JP_RE.search(p_addr)
        if our_postal and gp_postal and our_postal.group(1) != gp_postal.group(1):
            flags.append({
                "source": "places_api_new",
                "propertyId": hid,
                "hotelName": hname,
                "country": country,
                "field": "address",
                "category": "address_mismatch",
                "severity": "medium",
                "lookupMethod": lookup_method,
                "currentValue": str(hotel.get("address") or hotel.get("address_local") or "")[:120],
                "issue": f"Postal code {our_postal.group(1)} disagrees with Places postal code {gp_postal.group(1)} for '{p_name}'.",
                "suggestedAction": "Confirm exact street address and postal code on official hotel website.",
            })

    # 6. Enterprise-tier check: official website domain comparison
    if args.tier == "enterprise":
        gp_web = place.get("websiteUri") or ""
        our_web = hotel.get("website") or ""
        if gp_web and our_web:
            our_host = normalize_host(our_web)
            gp_host = normalize_host(gp_web)
            our_root = root_domain(our_host)
            gp_root = root_domain(gp_host)
            if our_root and gp_root and our_root != gp_root:
                is_ota_or_portal = (
                    our_root in OTA_HOSTS
                    or gp_root in OTA_HOSTS
                    or (our_root in CHAIN_PORTAL_DOMAINS and gp_root in CHAIN_PORTAL_DOMAINS)
                )
                flags.append({
                    "source": "places_api_new",
                    "propertyId": hid,
                    "hotelName": hname,
                    "country": country,
                    "field": "website",
                    "category": "website_mismatch",
                    "severity": "low" if is_ota_or_portal else "medium",
                    "lookupMethod": lookup_method,
                    "currentValue": our_web,
                    "issue": f"Dataset website domain ({our_host}) differs from Google Places website domain ({gp_host}).",
                    "suggestedAction": "Verify official hotel website URL directly in browser.",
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


def compile_report(args, out_dir: Path, audited_count: int, skipped_prohibited: list, halted_reason: str = ""):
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
        key = (f.get("propertyId"), f.get("field"), f.get("category"), f.get("issue"))
        if key not in seen:
            seen.add(key)
            deduped.append(f)

    sev_rank = {"high": 0, "medium": 1, "low": 2}
    deduped.sort(key=lambda x: (sev_rank.get(x.get("severity", "medium"), 1), x.get("propertyId") or 0))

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
        "dataset": "hotels",
        "tier": args.tier,
        "auditedCount": audited_count,
        "skippedProhibitedTerritoriesCount": len(skipped_prohibited),
        "skippedProhibitedIds": [h.get("id") for h in skipped_prohibited],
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
        "# Asia Luxury Hotels — Google Places API (New) QA Audit Summary",
        "",
        f"- **Generated:** {report['generatedAt']}",
        f"- **Tier:** `{args.tier}`",
        f"- **Properties Audited:** {audited_count}",
        f"- **Skipped (Prohibited Territories per GMP ToS):** {len(skipped_prohibited)}",
        f"- **Total Flags:** {len(deduped)} (High: {by_sev['high']}, Medium: {by_sev['medium']}, Low: {by_sev['low']})",
    ]
    if halted_reason:
        md_lines.append(f"- **Halted Early:** {halted_reason} *(progress saved — rerun without `--reset` to resume)*")
    md_lines.extend([
        "",
        "> *Ephemeral QA report. Verify flagged properties against official hotel websites before updating your dataset. Usage is subject to the Google Maps Platform Terms of Service (https://cloud.google.com/maps-platform/terms?utm_campaign=gmp_mcp_codeassist_v1_aistudio).*",
        "",
    ])
    for f in deduped:
        md_lines.append(
            f"- **[{str(f.get('severity', 'medium')).upper()}] #{f.get('propertyId')} {f.get('hotelName')} ({f.get('country', '')})** "
            f"`{f.get('field')}` ({f.get('category')}): {f.get('issue')} "
            f"-> *Action:* {f.get('suggestedAction') or ''}"
        )

    md_path = out_dir / "audit-summary.md"
    md_path.write_text("\n".join(md_lines) + "\n", encoding="utf-8")
    return report, report_path, md_path


def main():
    parser = argparse.ArgumentParser(
        description="Asia Luxury Map — Google Places API (New) Hotels & Resorts QA Auditor"
    )
    parser.add_argument("--input", default=str(DEFAULT_INPUT))
    parser.add_argument("--out-dir", default=str(DEFAULT_OUT_DIR))
    parser.add_argument("--api-key", default="", help="Override env GOOGLE_MAPS_API_KEY / GOOGLE_PLACES_API_KEY")
    parser.add_argument(
        "--tier",
        choices=["pro", "enterprise"],
        default="pro",
        help="pro = status + GPS + rebrand + postal code (lower cost); enterprise = + website domain check",
    )
    parser.add_argument("--country", default=None, help="Comma-separated country filter (e.g. Japan,Thailand)")
    parser.add_argument("--min-id", type=int, default=0, help="Only audit properties with id >= min-id")
    parser.add_argument("--max-id", type=int, default=999999999)
    parser.add_argument("--ids", default=None, help="Comma-separated specific property IDs")
    parser.add_argument("--missing-place-id", action="store_true", help="Only audit properties without google_place_id")
    parser.add_argument("--limit", type=int, default=None, help="Limit number of properties (great for smoke tests)")
    parser.add_argument("--force-search", action="store_true", help="Always use Text Search even if google_place_id exists")
    parser.add_argument("--max-drift-m", type=float, default=350.0, help="Flag GPS drift >= N meters (default: 350)")
    parser.add_argument("--high-drift-m", type=float, default=1000.0, help="Escalate GPS drift to HIGH >= N meters (default: 1000)")
    parser.add_argument("--delay", type=float, default=0.15, help="Seconds between API requests (default: 0.15)")
    parser.add_argument("--dry-run", action="store_true", help="Preview endpoints, field masks, and call counts without calling the API")
    parser.add_argument("--reset", action="store_true", help="Clear saved progress and start fresh")
    args = parser.parse_args()

    all_hotels = json.loads(Path(args.input).read_text(encoding="utf-8"))
    selected = [h for h in all_hotels if args.min_id <= h.get("id", 0) <= args.max_id]
    if args.country:
        wanted_countries = {c.strip().lower() for c in args.country.split(",") if c.strip()}
        selected = [h for h in selected if str(h.get("country") or "").strip().lower() in wanted_countries]
    if args.ids:
        wanted = {int(x.strip()) for x in args.ids.split(",") if x.strip()}
        selected = [h for h in selected if h.get("id") in wanted]
    if args.missing_place_id:
        selected = [h for h in selected if not h.get("google_place_id")]

    # Enforce Google Maps Platform Prohibited Territories compliance
    skipped_prohibited = [
        h for h in selected if str(h.get("country") or "").strip().lower() in PROHIBITED_COUNTRIES
    ]
    targets = [
        h for h in selected if str(h.get("country") or "").strip().lower() not in PROHIBITED_COUNTRIES
    ]

    if args.limit:
        targets = targets[: args.limit]

    details_count = sum(1 for h in targets if h.get("google_place_id") and not args.force_search)
    search_count = len(targets) - details_count

    print(
        f"Loaded {len(targets)} eligible hotels (of {len(all_hotels)} total; "
        f"{len(skipped_prohibited)} skipped in GMP Prohibited Territories). "
        f"Tier={args.tier} | Place Details: {details_count}, Text Search: {search_count}"
    )
    if skipped_prohibited:
        countries_skipped = sorted({str(h.get("country") or "") for h in skipped_prohibited})
        print(
            f"  Note: Skipped {len(skipped_prohibited)} propert(ies) in {', '.join(countries_skipped)} "
            f"per Google Maps Platform Prohibited Territories policy (verify via official websites / qwen_audit.py)."
        )

    if args.dry_run:
        print("\n[DRY RUN] No API calls will be made.")
        print("  Place Details FieldMask :", field_mask_for(args.tier, is_search=False))
        print("  Text Search FieldMask   :", field_mask_for(args.tier, is_search=True))
        print("  Attribution Header      :", f"X-Goog-Maps-Solution-ID: {SOLUTION_ID}")
        print("\nSample lookups (first 5):")
        for h in targets[:5]:
            pid = h.get("google_place_id")
            if pid and not args.force_search:
                print(f"  #{h['id']} {h['name']} ({h['country']}) -> GET /v1/places/{pid}")
            else:
                print(f"  #{h['id']} {h['name']} ({h['country']}) -> POST /v1/places:searchText query={build_text_query(h)!r}")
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

    remaining = [h for h in targets if h.get("id") not in done_set]
    print(f"Remaining to audit: {len(remaining)} ({len(targets) - len(remaining)} already completed)")

    halted_reason = ""
    for idx, hotel in enumerate(remaining, 1):
        hid = hotel.get("id")
        hname = hotel.get("name", f"#{hid}")
        country = hotel.get("country", "")
        pid = hotel.get("google_place_id") if not args.force_search else None
        lookup_method = "place_details" if pid else "text_search"
        print(f"  [{idx}/{len(remaining)}] #{hid} {hname} ({country}, {lookup_method})...", end=" ", flush=True)

        try:
            if pid:
                place = fetch_place_details(pid, country, api_key, args.tier)
                sim = 1.0
            else:
                candidates = search_place_by_text(hotel, api_key, args.tier)
                place, _, sim = pick_best_candidate(hotel, candidates)
                if place and place.get("id"):
                    discovered_ids[str(hid)] = place["id"]
                    save_json_file(out_dir / "discovered-place-ids.json", discovered_ids)

            h_flags = audit_hotel_against_place(hotel, place, lookup_method, sim, args)
            append_flags(out_dir, h_flags)
            done_set.add(hid)
            progress["done"] = sorted(done_set)
            save_json_file(out_dir / "progress.json", progress)
            print(f"{len(h_flags)} flag(s)")
        except PlacesApiHaltError as e:
            # Strict guardrail: NEVER auto-retry 400 / 403 / 429.
            halted_reason = str(e)
            print(f"HALTED ({e.status_code} {e.api_status})")
            print(f"\nStopped immediately (no automatic retry): {halted_reason}", file=sys.stderr)
            print("Progress has been saved. Fix API key/billing/quota and rerun to resume.", file=sys.stderr)
            break
        except Exception as e:
            err_flag = [{
                "source": "places_api_new",
                "propertyId": hid,
                "hotelName": hname,
                "country": country,
                "field": "api_lookup",
                "category": "lookup_error",
                "severity": "low",
                "lookupMethod": lookup_method,
                "currentValue": pid or build_text_query(hotel),
                "issue": f"Lookup error: {str(e)[:200]}",
                "suggestedAction": "Retry this specific ID later with --ids.",
            }]
            append_flags(out_dir, err_flag)
            print(f"ERROR ({str(e)[:80]})")

        if args.delay > 0 and idx < len(remaining):
            time.sleep(args.delay)

    audited_total = sum(1 for h in targets if h.get("id") in done_set)
    report, report_path, md_path = compile_report(args, out_dir, audited_total, skipped_prohibited, halted_reason)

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
