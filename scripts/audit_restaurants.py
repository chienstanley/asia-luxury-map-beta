#!/usr/bin/env python3
"""
Asia Luxury Map — Japan Dining & Cafe Dataset Auditor (Python 3 stdlib only, zero dependencies)

Usage:
  1) Offline audit (free, instant):
       python3 scripts/audit_restaurants.py --min-id 10361

  2) Live Google Places API (New) verification (OPEN/CLOSED, Place ID, >200m drift):
       GOOGLE_PLACES_API_KEY="YOUR_KEY" python3 scripts/audit_restaurants.py --google-places --min-id 10361 --apply

  3) Official website & reservation URL reachability check:
       python3 scripts/audit_restaurants.py --check-urls --min-id 10361
"""

import argparse
import concurrent.futures
import json
import math
import os
import re
import ssl
import sys
import time
import urllib.error
import urllib.request
from datetime import datetime, timezone

VALID_CUISINES = {
    'sushi', 'kaiseki-kappo', 'tempura', 'yakitori', 'wagyu-yakiniku',
    'ramen', 'soba-udon', 'tonkatsu-yoshoku', 'unagi-fugu-crab',
    'regional-specialty', 'curry', 'french', 'italian', 'spanish',
    'chinese-asian', 'pizza-izakaya',
    'dessert-sweets', 'bakery-cafe', 'tea-salon', 'coffee-kissaten'
}
VALID_BOOKING = {'walk-in', 'easy-online', 'concierge', 'hard', 'regulars-only'}
VALID_REGIONS = {
    'japan-tokyo', 'japan-kyoto', 'japan-osaka', 'japan-hokkaido',
    'japan-kyushu', 'japan-hakone', 'japan-okinawa', 'japan-other'
}
VALID_MEALS = {'breakfast', 'lunch', 'afternoon', 'dinner'}

NON_TW_RULES = [
    (re.compile(r'酒店'), 'Use 飯店 instead of 酒店'),
    (re.compile(r'(?<!地下)地鐵'), 'Use 地下鐵 for consistency'),
    (re.compile(r'質量'), 'Use 品質 instead of 質量'),
    (re.compile(r'視頻'), 'Use 影片 instead of 視頻'),
    (re.compile(r'打車'), 'Use 計程車 instead of 打車'),
    (re.compile(r'公交'), 'Use 公車 instead of 公交'),
    (re.compile(r'信息'), 'Use 資訊 instead of 信息'),
    (re.compile(r'芝士'), 'Use 起司 instead of 芝士'),
    (re.compile(r'牛角包'), 'Use 可頌 instead of 牛角包'),
    (re.compile(r'三文治'), 'Use 三明治 instead of 三文治'),
    (re.compile(r'雪糕|冰激凌'), 'Use 冰淇淋 / 霜淇淋'),
    (re.compile(r'土豆'), 'Use 馬鈴薯 instead of 土豆'),
    (re.compile(r'意大利'), 'Use 義大利 instead of 意大利'),
    (re.compile(r'黃油'), 'Use 奶油 instead of 黃油'),
    (re.compile(r'酸奶'), 'Use 優格 / 優酪乳'),
    (re.compile(r'米芝蓮'), 'Use 米其林 instead of 米芝蓮'),
    (re.compile(r'網紅|吃貨|絕絕子'), 'Avoid PRC slang in luxury editorial copy'),
    (re.compile(r'波蘭波特蘭'), 'Portland mistranslation typo'),
]

SIMP_RE = re.compile(r'[为国这来时个会们发对过实学经动现开当进样种将从与还体点业义电门问间关机话头给让认设总该应报场产员边变记战条联军选观书车东长风龙鸟鱼马鸡麦齐齿龟]')
CJK_RE = re.compile(r'[\u3040-\u30ff\u4e00-\u9fff]')

ZH_FIELDS = [
    'nameZh', 'chinese_name', 'city_zh', 'neighborhood_zh', 'prefecture_zh',
    'cuisine_zh', 'description_zh', 'booking_strategy_zh',
    'practical_notes_zh', 'family_and_children_policy_zh'
]
EN_FIELDS = [
    'name', 'address', 'neighborhood', 'city', 'cuisine_type',
    'description', 'booking_strategy', 'practical_notes', 'family_and_children_policy'
]


def haversine_m(lat1, lng1, lat2, lng2):
    r = 6371000.0
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp = math.radians(lat2 - lat1)
    dl = math.radians(lng2 - lng1)
    a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return r * 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))


def norm_name(s):
    return re.sub(r'[^a-z0-9\u3040-\u30ff\u4e00-\u9fff]', '', (s or '').lower())


def main():
    ap = argparse.ArgumentParser(description='Audit Asia Luxury Map Japan dining dataset')
    ap.add_argument('--input', default='public/restaurants-database-japan.json')
    ap.add_argument('--cache', default='audit-google-places-cache.json')
    ap.add_argument('--out-dir', default='.')
    ap.add_argument('--min-id', type=int, default=0)
    ap.add_argument('--max-id', type=int, default=999999999)
    ap.add_argument('--google-places', action='store_true')
    ap.add_argument('--only-missing', action='store_true')
    ap.add_argument('--check-urls', action='store_true')
    ap.add_argument('--apply', action='store_true')
    ap.add_argument('--no-report', action='store_true')
    args = ap.parse_args()

    with open(args.input, encoding='utf-8') as f:
        all_venues = json.load(f)

    targets = [r for r in all_venues if args.min_id <= r.get('id', 0) <= args.max_id]
    print(f'\nAuditing {len(targets)} venues (of {len(all_venues)} total) from {args.input}...\n')

    findings = {
        'audited_at': datetime.now(timezone.utc).isoformat(),
        'input_file': args.input,
        'total_dataset': len(all_venues),
        'audited_count': len(targets),
        'schema_errors': [],
        'duplicates': [],
        'zh_tw_issues': [],
        'english_issues': [],
        'missing_google_place_id': [],
        'non_exact_tabelog_urls': [],
        'google_places_checks': {
            'checked': 0,
            'operational': 0,
            'closed_or_flagged': [],
            'coord_drift_gt_200m': [],
            'not_found': [],
            'applied_updates': 0,
        },
        'url_checks': {'checked': 0, 'broken': []},
    }

    # 1. Duplicate check across entire dataset
    seen_ids, seen_names, seen_jp = set(), {}, {}
    for r in all_venues:
        rid = r.get('id')
        if rid in seen_ids:
            findings['duplicates'].append({'type': 'id', 'id': rid, 'name': r.get('name')})
        seen_ids.add(rid)
        nk = norm_name(r.get('name'))
        if nk in seen_names:
            findings['duplicates'].append({'type': 'name', 'id': rid, 'name': r.get('name'), 'existing_id': seen_names[nk]})
        elif nk:
            seen_names[nk] = rid
        jk = norm_name(r.get('japanese_name'))
        if jk in seen_jp:
            findings['duplicates'].append({'type': 'japanese_name', 'id': rid, 'name': r.get('name'), 'existing_id': seen_jp[jk]})
        elif jk:
            seen_jp[jk] = rid

    # 2. Schema & Language compliance check
    req_fields = ['id', 'name', 'nameZh', 'japanese_name', 'lat', 'lng', 'region', 'cuisine_category', 'booking_difficulty', 'description', 'description_zh']
    for r in targets:
        rid, rname = r.get('id'), r.get('name')
        for k in req_fields:
            if r.get(k) in (None, ''):
                findings['schema_errors'].append({'id': rid, 'name': rname, 'issue': f'Missing required field: {k}'})
        if r.get('cuisine_category') not in VALID_CUISINES:
            findings['schema_errors'].append({'id': rid, 'name': rname, 'issue': f"Unknown cuisine_category: {r.get('cuisine_category')}"})
        if r.get('booking_difficulty') not in VALID_BOOKING:
            findings['schema_errors'].append({'id': rid, 'name': rname, 'issue': f"Unknown booking_difficulty: {r.get('booking_difficulty')}"})
        if r.get('region') not in VALID_REGIONS:
            findings['schema_errors'].append({'id': rid, 'name': rname, 'issue': f"Unknown region: {r.get('region')}"})
        lat, lng = r.get('lat', 0), r.get('lng', 0)
        if not (24.0 <= lat <= 45.8 and 122.5 <= lng <= 146.0):
            findings['schema_errors'].append({'id': rid, 'name': rname, 'issue': f'Out of Japan bounds: ({lat}, {lng})'})
        for m in (r.get('meal_periods') or []):
            if m not in VALID_MEALS:
                findings['schema_errors'].append({'id': rid, 'name': rname, 'issue': f'Unknown meal_period: {m}'})
        score = r.get('tabelog_score')
        if score is not None and not (3.0 <= score <= 5.0):
            findings['schema_errors'].append({'id': rid, 'name': rname, 'issue': f'Suspicious tabelog_score: {score}'})

        for field in ZH_FIELDS:
            val = str(r.get(field) or '')
            if not val:
                continue
            for pat, label in NON_TW_RULES:
                if pat.search(val):
                    findings['zh_tw_issues'].append({'id': rid, 'name': rname, 'field': field, 'issue': label, 'snippet': val[:90]})
            simp = SIMP_RE.findall(val)
            if simp:
                findings['zh_tw_issues'].append({'id': rid, 'name': rname, 'field': field, 'issue': f"Possible simplified chars: {''.join(sorted(set(simp)))}", 'snippet': val[:90]})
            if field == 'description_zh' and '！' in val:
                findings['zh_tw_issues'].append({'id': rid, 'name': rname, 'field': field, 'issue': 'Contains exclamation mark (！)', 'snippet': val[:90]})

        for field in EN_FIELDS:
            val = str(r.get(field) or '')
            if val and CJK_RE.search(val):
                findings['english_issues'].append({'id': rid, 'name': rname, 'field': field, 'issue': 'Contains inline CJK characters', 'snippet': val[:90]})
        for dish in (r.get('signature_dishes') or []):
            if CJK_RE.search(str(dish)):
                findings['english_issues'].append({'id': rid, 'name': rname, 'field': 'signature_dishes', 'issue': 'Contains inline CJK characters', 'snippet': dish})

        if not r.get('google_place_id'):
            findings['missing_google_place_id'].append({'id': rid, 'name': rname, 'query': r.get('places_search_query')})
        if not r.get('tabelog_url_exact'):
            findings['non_exact_tabelog_urls'].append({'id': rid, 'name': rname, 'url': r.get('tabelog_url')})

    # 3. Optional Google Places API (New) Live Check
    if args.google_places:
        api_key = os.environ.get('GOOGLE_PLACES_API_KEY')
        if not api_key:
            print('ERROR: --google-places requires GOOGLE_PLACES_API_KEY in environment.', file=sys.stderr)
            sys.exit(1)

        cache = {}
        if os.path.exists(args.cache):
            try:
                with open(args.cache, encoding='utf-8') as f:
                    cache = json.load(f)
            except Exception:
                cache = {}

        queue = [r for r in targets if not args.only_missing or not r.get('google_place_id')]
        print(f'Running Google Places API (New) check on {len(queue)} venues (cached: {len(cache)})...')

        for i, r in enumerate(queue):
            ck = str(r['id'])
            place = cache.get(ck)
            if not place:
                query = r.get('places_search_query') or f"{r.get('japanese_name') or r.get('name')} {r.get('city') or ''} Japan"
                payload = json.dumps({
                    'textQuery': query,
                    'languageCode': 'en',
                    'maxResultCount': 1,
                    'locationBias': {
                        'circle': {
                            'center': {'latitude': r['lat'], 'longitude': r['lng']},
                            'radius': 2500.0
                        }
                    }
                }).encode('utf-8')
                req = urllib.request.Request(
                    'https://places.googleapis.com/v1/places:searchText',
                    data=payload,
                    headers={
                        'Content-Type': 'application/json',
                        'X-Goog-Api-Key': api_key,
                        'X-Goog-FieldMask': 'places.id,places.displayName,places.businessStatus,places.location,places.googleMapsUri,places.formattedAddress,places.rating,places.userRatingCount'
                    },
                    method='POST'
                )
                try:
                    with urllib.request.urlopen(req, timeout=15) as resp:
                        data = json.loads(resp.read().decode('utf-8'))
                    place = (data.get('places') or [None])[0] or {'_notFound': True}
                    cache[ck] = place
                    with open(args.cache, 'w', encoding='utf-8') as f:
                        json.dump(cache, f, ensure_ascii=False, indent=2)
                    time.sleep(0.14)
                except urllib.error.HTTPError as e:
                    err_body = e.read().decode('utf-8', errors='ignore')[:140]
                    print(f"  [{r['id']}] API error {e.code}: {err_body}")
                    continue
                except Exception as e:
                    print(f"  [{r['id']}] Request failed: {e}")
                    continue

            gp = findings['google_places_checks']
            gp['checked'] += 1
            if place.get('_notFound'):
                gp['not_found'].append({'id': r['id'], 'name': r['name'], 'query': r.get('places_search_query')})
                continue

            status = place.get('businessStatus', 'UNKNOWN')
            matched_name = (place.get('displayName') or {}).get('text')
            if status == 'OPERATIONAL':
                gp['operational'] += 1
            else:
                gp['closed_or_flagged'].append({
                    'id': r['id'], 'name': r['name'], 'status': status,
                    'matched_name': matched_name, 'google_maps_url': place.get('googleMapsUri')
                })

            loc = place.get('location') or {}
            plat, plng = loc.get('latitude'), loc.get('longitude')
            drift_m = round(haversine_m(r['lat'], r['lng'], plat, plng)) if (plat and plng) else None
            if drift_m is not None and drift_m > 200:
                gp['coord_drift_gt_200m'].append({
                    'id': r['id'], 'name': r['name'], 'matched_name': matched_name,
                    'drift_meters': drift_m, 'stored': [r['lat'], r['lng']],
                    'google': [plat, plng], 'google_address': place.get('formattedAddress')
                })

            if args.apply and status == 'OPERATIONAL' and (drift_m is None or drift_m < 2000):
                changed = False
                if place.get('id') and r.get('google_place_id') != place['id']:
                    r['google_place_id'] = place['id']
                    changed = True
                if place.get('googleMapsUri') and r.get('google_maps_url') != place['googleMapsUri']:
                    r['google_maps_url'] = place['googleMapsUri']
                    changed = True
                if drift_m is not None and 35 < drift_m < 2000:
                    r['lat'] = round(plat, 6)
                    r['lng'] = round(plng, 6)
                    changed = True
                if changed:
                    gp['applied_updates'] += 1

            if (i + 1) % 25 == 0 or i == len(queue) - 1:
                print(f'  Checked {i + 1}/{len(queue)}...')

        if args.apply and findings['google_places_checks']['applied_updates'] > 0:
            with open(args.input, 'w', encoding='utf-8') as f:
                json.dump(all_venues, f, ensure_ascii=False, indent=2)
            print(f"Applied {findings['google_places_checks']['applied_updates']} Google Places updates to {args.input}")

    # 4. Optional URL Check
    if args.check_urls:
        url_items = []
        for r in targets:
            if r.get('website'):
                url_items.append({'id': r['id'], 'name': r['name'], 'field': 'website', 'url': r['website']})
            if r.get('reservation_url') and r.get('reservation_url') != r.get('website'):
                url_items.append({'id': r['id'], 'name': r['name'], 'field': 'reservation_url', 'url': r['reservation_url']})
        print(f'Checking {len(url_items)} URLs...')
        ctx = ssl.create_default_context()

        def check_one(item):
            headers = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)'}
            for method in ('HEAD', 'GET'):
                try:
                    req = urllib.request.Request(item['url'], headers=headers, method=method)
                    with urllib.request.urlopen(req, timeout=8, context=ctx) as resp:
                        return None if resp.status < 400 else {**item, 'status': resp.status}
                except urllib.error.HTTPError as e:
                    if e.code in (405, 403) and method == 'HEAD':
                        continue
                    if e.code in (403, 429):
                        return None
                    return {**item, 'status': e.code}
                except Exception as e:
                    return {**item, 'error': str(e)[:80]}
            return None

        with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
            for res in ex.map(check_one, url_items):
                findings['url_checks']['checked'] += 1
                if res:
                    findings['url_checks']['broken'].append(res)

    print('═══════════════════════════════════════════════════════')
    print(f"  AUDIT SUMMARY ({findings['audited_count']} venues checked)")
    print('═══════════════════════════════════════════════════════')
    print(f"  Schema / Bounds Errors  : {len(findings['schema_errors'])}")
    print(f"  Duplicates              : {len(findings['duplicates'])}")
    print(f"  zh-TW Language Issues   : {len(findings['zh_tw_issues'])}")
    print(f"  English CJK Leak Issues : {len(findings['english_issues'])}")
    print(f"  Missing Google Place ID : {len(findings['missing_google_place_id'])}")
    print(f"  Search-Fallback Tabelog : {len(findings['non_exact_tabelog_urls'])}")
    if args.google_places:
        gp = findings['google_places_checks']
        print(f"  Google Places Checked   : {gp['checked']} (Operational: {gp['operational']}, Closed/Flagged: {len(gp['closed_or_flagged'])}, Drift >200m: {len(gp['coord_drift_gt_200m'])}, Not Found: {len(gp['not_found'])})")
    if args.check_urls:
        uc = findings['url_checks']
        print(f"  URLs Checked            : {uc['checked']} (Broken/Timeout: {len(uc['broken'])})")
    print('═══════════════════════════════════════════════════════\n')

    if not args.no_report:
        json_path = os.path.join(args.out_dir, 'audit-report.json')
        md_path = os.path.join(args.out_dir, 'audit-summary.md')
        with open(json_path, 'w', encoding='utf-8') as f:
            json.dump(findings, f, ensure_ascii=False, indent=2)

        lines = [
            '# Japan Dining & Café Audit Summary',
            '',
            f"- **Audited At:** {findings['audited_at']}",
            f"- **Dataset:** `{args.input}` ({findings['audited_count']} of {findings['total_dataset']} venues)",
            f"- **Schema / Bounds Errors:** {len(findings['schema_errors'])}",
            f"- **Duplicates:** {len(findings['duplicates'])}",
            f"- **zh-TW Language Issues:** {len(findings['zh_tw_issues'])}",
            f"- **English CJK Leaks:** {len(findings['english_issues'])}",
            f"- **Missing Google Place IDs:** {len(findings['missing_google_place_id'])}",
            f"- **Tabelog Search-Fallback URLs:** {len(findings['non_exact_tabelog_urls'])}",
            ''
        ]
        if findings['google_places_checks']['closed_or_flagged']:
            lines += [f"## Closed or Flagged Venues ({len(findings['google_places_checks']['closed_or_flagged'])})", '']
            for x in findings['google_places_checks']['closed_or_flagged']:
                lines.append(f"- **[{x['id']}] {x['name']}**: `{x['status']}` (matched: {x.get('matched_name') or 'n/a'})")
            lines.append('')
        if findings['google_places_checks']['coord_drift_gt_200m']:
            lines += [f"## Coordinate Drift > 200m ({len(findings['google_places_checks']['coord_drift_gt_200m'])})", '']
            for x in findings['google_places_checks']['coord_drift_gt_200m']:
                lines.append(f"- **[{x['id']}] {x['name']}**: {x['drift_meters']}m drift (matched: {x.get('matched_name')}) — {x.get('google_address') or ''}")
            lines.append('')
        if findings['url_checks']['broken']:
            lines += [f"## Broken / Unreachable URLs ({len(findings['url_checks']['broken'])})", '']
            for x in findings['url_checks']['broken']:
                lines.append(f"- **[{x['id']}] {x['name']}** (`{x['field']}`): {x.get('status') or x.get('error')} — {x['url']}")
            lines.append('')

        with open(md_path, 'w', encoding='utf-8') as f:
            f.write('\n'.join(lines))
        print(f'Reports written to {json_path} and {md_path}')


if __name__ == '__main__':
    main()
