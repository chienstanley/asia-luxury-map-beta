#!/usr/bin/env node
/**
 * Asia Luxury Map — Japan Dining & Café Dataset Auditor
 *
 * Modes:
 *   1) Offline Audit (default, free, instant):
 *        node scripts/audit-restaurants.mjs
 *        node scripts/audit-restaurants.mjs --min-id=10361
 *
 *   2) Google Places API (New) Live Verification (checks OPEN/CLOSED, Place ID, coord drift):
 *        GOOGLE_PLACES_API_KEY="YOUR_KEY" node scripts/audit-restaurants.mjs --google-places --min-id=10361
 *        GOOGLE_PLACES_API_KEY="YOUR_KEY" node scripts/audit-restaurants.mjs --google-places --only-missing --apply
 *
 *   3) Website / Reservation URL Reachability Check:
 *        node scripts/audit-restaurants.mjs --check-urls --min-id=10361
 *
 * Outputs:
 *   - Terminal summary
 *   - audit-report.json  (structured findings)
 *   - audit-summary.md   (human-readable checklist)
 */

import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const getArg = (prefix, fallback = null) => {
  const hit = args.find((a) => a.startsWith(prefix + '='));
  return hit ? hit.slice(prefix.length + 1) : fallback;
};
const hasFlag = (flag) => args.includes(flag);

const INPUT_FILE = getArg('--input', 'public/restaurants-database-japan.json');
const CACHE_FILE = getArg('--cache', 'audit-google-places-cache.json');
const OUT_DIR = getArg('--out-dir', '.');
const MIN_ID = Number(getArg('--min-id', '0'));
const MAX_ID = Number(getArg('--max-id', '999999999'));
const RUN_PLACES = hasFlag('--google-places');
const ONLY_MISSING_PLACE_ID = hasFlag('--only-missing');
const CHECK_URLS = hasFlag('--check-urls');
const APPLY_FIXES = hasFlag('--apply');
const WRITE_REPORTS = !hasFlag('--no-report');

const VALID_CUISINES = new Set([
  'sushi', 'kaiseki-kappo', 'tempura', 'yakitori', 'wagyu-yakiniku',
  'ramen', 'soba-udon', 'tonkatsu-yoshoku', 'unagi-fugu-crab',
  'regional-specialty', 'curry', 'french', 'italian', 'spanish',
  'chinese-asian', 'pizza-izakaya',
  'dessert-sweets', 'bakery-cafe', 'tea-salon', 'coffee-kissaten'
]);

const VALID_BOOKING = new Set([
  'walk-in', 'easy-online', 'concierge', 'hard', 'regulars-only'
]);

const VALID_REGIONS = new Set([
  'japan-tokyo', 'japan-kyoto', 'japan-osaka', 'japan-hokkaido',
  'japan-kyushu', 'japan-hakone', 'japan-okinawa', 'japan-other'
]);

const VALID_MEALS = new Set(['breakfast', 'lunch', 'afternoon', 'dinner']);

// Mainland/HK phrasing that conflicts with Taiwan zh-TW standard used in this app
const NON_TW_RULES = [
  { pattern: /酒店/g, suggest: '飯店', label: 'Use 飯店 instead of 酒店' },
  { pattern: /(?<!地下)地鐵/g, suggest: '地下鐵', label: 'Use 地下鐵 for consistency' },
  { pattern: /質量/g, suggest: '品質', label: 'Use 品質 instead of 質量' },
  { pattern: /視頻/g, suggest: '影片', label: 'Use 影片 instead of 視頻' },
  { pattern: /打車/g, suggest: '搭計程車', label: 'Use 計程車 instead of 打車' },
  { pattern: /公交/g, suggest: '公車', label: 'Use 公車 instead of 公交' },
  { pattern: /信息/g, suggest: '資訊', label: 'Use 資訊 instead of 信息' },
  { pattern: /芝士/g, suggest: '起司', label: 'Use 起司 instead of 芝士' },
  { pattern: /牛角包/g, suggest: '可頌', label: 'Use 可頌 instead of 牛角包' },
  { pattern: /三文治/g, suggest: '三明治', label: 'Use 三明治 instead of 三文治' },
  { pattern: /雪糕|冰激凌/g, suggest: '冰淇淋 / 霜淇淋', label: 'Use 冰淇淋 / 霜淇淋' },
  { pattern: /土豆/g, suggest: '馬鈴薯', label: 'Use 馬鈴薯 instead of 土豆' },
  { pattern: /意大利/g, suggest: '義大利', label: 'Use 義大利 instead of 意大利' },
  { pattern: /黃油/g, suggest: '奶油', label: 'Use 奶油 instead of 黃油' },
  { pattern: /酸奶/g, suggest: '優格 / 優酪乳', label: 'Use 優格 / 優酪乳' },
  { pattern: /米芝蓮/g, suggest: '米其林', label: 'Use 米其林 instead of 米芝蓮' },
  { pattern: /網紅|吃貨|絕絕子/g, suggest: '人氣 / 饕客', label: 'Avoid PRC slang in luxury editorial copy' },
  { pattern: /波蘭波特蘭/g, suggest: '美國波特蘭', label: 'Portland mistranslation typo' }
];

const SIMPLIFIED_CHARS_RE = /[为国这来时个会们发对过实学经动现开当进样种将从与还体点业义电门问间关机话头给让认设总该应报场产员边变记战条联军选观书车东长风龙鸟鱼马鸡麦齐齿龟]/g;
const CJK_RE = /[\u3040-\u30ff\u4e00-\u9fff]/;

function haversineMeters(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function normName(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9\u3040-\u30ff\u4e00-\u9fff]/g, '');
}

const raw = fs.readFileSync(INPUT_FILE, 'utf8');
const allVenues = JSON.parse(raw);
const targetVenues = allVenues.filter((r) => r.id >= MIN_ID && r.id <= MAX_ID);

console.log(`\nAuditing ${targetVenues.length} venues (of ${allVenues.length} total) from ${INPUT_FILE}...\n`);

const findings = {
  audited_at: new Date().toISOString(),
  input_file: INPUT_FILE,
  total_dataset: allVenues.length,
  audited_count: targetVenues.length,
  schema_errors: [],
  duplicates: [],
  zh_tw_issues: [],
  english_issues: [],
  missing_google_place_id: [],
  non_exact_tabelog_urls: [],
  google_places_checks: {
    checked: 0,
    operational: 0,
    closed_or_flagged: [],
    coord_drift_gt_200m: [],
    not_found: [],
    applied_updates: 0
  },
  url_checks: {
    checked: 0,
    broken: []
  }
};

// 1. Offline Schema, Bounds & Duplicate Audit
const seenIds = new Set();
const seenNames = new Map();
const seenJp = new Map();

for (const r of allVenues) {
  if (seenIds.has(r.id)) {
    findings.duplicates.push({ type: 'id', id: r.id, name: r.name });
  }
  seenIds.add(r.id);

  const nk = normName(r.name);
  if (nk && seenNames.has(nk)) {
    findings.duplicates.push({ type: 'name', id: r.id, name: r.name, existing_id: seenNames.get(nk) });
  } else if (nk) {
    seenNames.set(nk, r.id);
  }

  const jk = normName(r.japanese_name);
  if (jk && seenJp.has(jk)) {
    findings.duplicates.push({ type: 'japanese_name', id: r.id, name: r.name, existing_id: seenJp.get(jk) });
  } else if (jk) {
    seenJp.set(jk, r.id);
  }
}

const ZH_FIELDS = [
  'nameZh', 'chinese_name', 'city_zh', 'neighborhood_zh', 'prefecture_zh',
  'cuisine_zh', 'description_zh', 'booking_strategy_zh',
  'practical_notes_zh', 'family_and_children_policy_zh'
];
const EN_FIELDS = [
  'name', 'address', 'neighborhood', 'city', 'cuisine_type',
  'description', 'booking_strategy', 'practical_notes', 'family_and_children_policy'
];

for (const r of targetVenues) {
  // Required fields & valid enums
  const req = ['id', 'name', 'nameZh', 'japanese_name', 'lat', 'lng', 'region', 'cuisine_category', 'booking_difficulty', 'description', 'description_zh'];
  for (const k of req) {
    if (r[k] === undefined || r[k] === null || r[k] === '') {
      findings.schema_errors.push({ id: r.id, name: r.name, issue: `Missing required field: ${k}` });
    }
  }
  if (!VALID_CUISINES.has(r.cuisine_category)) {
    findings.schema_errors.push({ id: r.id, name: r.name, issue: `Unknown cuisine_category: ${r.cuisine_category}` });
  }
  if (!VALID_BOOKING.has(r.booking_difficulty)) {
    findings.schema_errors.push({ id: r.id, name: r.name, issue: `Unknown booking_difficulty: ${r.booking_difficulty}` });
  }
  if (!VALID_REGIONS.has(r.region)) {
    findings.schema_errors.push({ id: r.id, name: r.name, issue: `Unknown region: ${r.region}` });
  }
  if (!(r.lat >= 24.0 && r.lat <= 45.8 && r.lng >= 122.5 && r.lng <= 146.0)) {
    findings.schema_errors.push({ id: r.id, name: r.name, issue: `Coordinates out of Japan bounds: (${r.lat}, ${r.lng})` });
  }
  for (const m of (r.meal_periods || [])) {
    if (!VALID_MEALS.has(m)) {
      findings.schema_errors.push({ id: r.id, name: r.name, issue: `Unknown meal_period: ${m}` });
    }
  }
  if (r.tabelog_score !== null && r.tabelog_score !== undefined && (r.tabelog_score < 3.0 || r.tabelog_score > 5.0)) {
    findings.schema_errors.push({ id: r.id, name: r.name, issue: `Suspicious tabelog_score: ${r.tabelog_score}` });
  }

  // zh-TW compliance checks
  for (const field of ZH_FIELDS) {
    const val = String(r[field] || '');
    if (!val) continue;
    for (const rule of NON_TW_RULES) {
      if (rule.pattern.test(val)) {
        rule.pattern.lastIndex = 0;
        findings.zh_tw_issues.push({ id: r.id, name: r.name, field, issue: rule.label, snippet: val.slice(0, 90) });
      }
    }
    const simpHits = val.match(SIMPLIFIED_CHARS_RE);
    if (simpHits) {
      findings.zh_tw_issues.push({ id: r.id, name: r.name, field, issue: `Possible simplified chars: ${[...new Set(simpHits)].join('')}`, snippet: val.slice(0, 90) });
    }
    if (field === 'description_zh' && val.includes('！')) {
      findings.zh_tw_issues.push({ id: r.id, name: r.name, field, issue: 'Contains exclamation mark (！) — use calm editorial period (。)', snippet: val.slice(0, 90) });
    }
  }

  // English fields CJK leak check
  for (const field of EN_FIELDS) {
    const val = String(r[field] || '');
    if (val && CJK_RE.test(val)) {
      findings.english_issues.push({ id: r.id, name: r.name, field, issue: 'Contains inline CJK characters', snippet: val.slice(0, 90) });
    }
  }
  for (const dish of (r.signature_dishes || [])) {
    if (CJK_RE.test(String(dish))) {
      findings.english_issues.push({ id: r.id, name: r.name, field: 'signature_dishes', issue: 'Contains inline CJK characters', snippet: dish });
    }
  }

  if (!r.google_place_id) {
    findings.missing_google_place_id.push({ id: r.id, name: r.name, query: r.places_search_query });
  }
  if (!r.tabelog_url_exact) {
    findings.non_exact_tabelog_urls.push({ id: r.id, name: r.name, url: r.tabelog_url });
  }
}

// 2. Optional Google Places API (New) Live Verification
async function runGooglePlacesAudit() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    console.error('ERROR: --google-places requires GOOGLE_PLACES_API_KEY in environment.');
    process.exit(1);
  }

  let cache = {};
  if (fs.existsSync(CACHE_FILE)) {
    try { cache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8')); } catch {}
  }

  const queue = targetVenues.filter((r) => !ONLY_MISSING_PLACE_ID || !r.google_place_id);
  console.log(`Running Google Places API (New) check on ${queue.length} venues (cached: ${Object.keys(cache).length})...`);

  for (let i = 0; i < queue.length; i++) {
    const r = queue[i];
    const cacheKey = String(r.id);
    let place = cache[cacheKey];

    if (!place) {
      const textQuery = r.places_search_query || `${r.japanese_name || r.name} ${r.city || ''} Japan`;
      const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'places.id,places.displayName,places.businessStatus,places.location,places.googleMapsUri,places.formattedAddress,places.rating,places.userRatingCount'
        },
        body: JSON.stringify({
          textQuery,
          languageCode: 'en',
          maxResultCount: 1,
          locationBias: {
            circle: {
              center: { latitude: r.lat, longitude: r.lng },
              radius: 2500.0
            }
          }
        })
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error(`  [${r.id}] API error ${res.status}: ${errText.slice(0, 140)}`);
        continue;
      }

      const data = await res.json();
      place = (data.places && data.places[0]) || { _notFound: true };
      cache[cacheKey] = place;
      fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2), 'utf8');
      await new Promise((resolve) => setTimeout(resolve, 140)); // gentle rate pacing
    }

    findings.google_places_checks.checked++;
    if (place._notFound) {
      findings.google_places_checks.not_found.push({ id: r.id, name: r.name, query: r.places_search_query });
      continue;
    }

    const status = place.businessStatus || 'UNKNOWN';
    if (status === 'OPERATIONAL') {
      findings.google_places_checks.operational++;
    } else {
      findings.google_places_checks.closed_or_flagged.push({
        id: r.id,
        name: r.name,
        status,
        matched_name: place.displayName?.text,
        google_maps_url: place.googleMapsUri
      });
    }

    const pLat = place.location?.latitude;
    const pLng = place.location?.longitude;
    const driftM = (pLat && pLng) ? Math.round(haversineMeters(r.lat, r.lng, pLat, pLng)) : null;

    if (driftM !== null && driftM > 200) {
      findings.google_places_checks.coord_drift_gt_200m.push({
        id: r.id,
        name: r.name,
        matched_name: place.displayName?.text,
        drift_meters: driftM,
        stored: [r.lat, r.lng],
        google: [pLat, pLng],
        google_address: place.formattedAddress
      });
    }

    if (APPLY_FIXES && status === 'OPERATIONAL' && (driftM === null || driftM < 2000)) {
      let changed = false;
      if (place.id && r.google_place_id !== place.id) {
        r.google_place_id = place.id;
        changed = true;
      }
      if (place.googleMapsUri && r.google_maps_url !== place.googleMapsUri) {
        r.google_maps_url = place.googleMapsUri;
        changed = true;
      }
      if (driftM !== null && driftM > 35 && driftM < 2000) {
        r.lat = Number(pLat.toFixed(6));
        r.lng = Number(pLng.toFixed(6));
        changed = true;
      }
      if (changed) findings.google_places_checks.applied_updates++;
    }

    if ((i + 1) % 25 === 0 || i === queue.length - 1) {
      console.log(`  Checked ${i + 1}/${queue.length}...`);
    }
  }

  if (APPLY_FIXES && findings.google_places_checks.applied_updates > 0) {
    fs.writeFileSync(INPUT_FILE, JSON.stringify(allVenues, null, 2), 'utf8');
    console.log(`Applied ${findings.google_places_checks.applied_updates} Google Places updates to ${INPUT_FILE}`);
  }
}

// 3. Optional Website / Reservation URL Reachability Audit
async function runUrlAudit() {
  const urlsToCheck = [];
  for (const r of targetVenues) {
    if (r.website) urlsToCheck.push({ id: r.id, name: r.name, field: 'website', url: r.website });
    if (r.reservation_url && r.reservation_url !== r.website) {
      urlsToCheck.push({ id: r.id, name: r.name, field: 'reservation_url', url: r.reservation_url });
    }
  }
  console.log(`Checking ${urlsToCheck.length} URLs...`);

  const CONCURRENCY = 8;
  let idx = 0;
  async function worker() {
    while (idx < urlsToCheck.length) {
      const item = urlsToCheck[idx++];
      findings.url_checks.checked++;
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 7000);
        let res = await fetch(item.url, { method: 'HEAD', redirect: 'follow', signal: ctrl.signal });
        if (res.status === 405 || res.status === 403) {
          res = await fetch(item.url, { method: 'GET', redirect: 'follow', signal: ctrl.signal });
        }
        clearTimeout(timer);
        if (res.status >= 400 && res.status !== 403 && res.status !== 429) {
          findings.url_checks.broken.push({ ...item, status: res.status });
        }
      } catch (err) {
        findings.url_checks.broken.push({ ...item, error: err.name === 'AbortError' ? 'TIMEOUT' : err.message });
      }
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
}

if (RUN_PLACES) await runGooglePlacesAudit();
if (CHECK_URLS) await runUrlAudit();

// Print concise terminal summary
console.log('═══════════════════════════════════════════════════════');
console.log(`  AUDIT SUMMARY (${findings.audited_count} venues checked)`);
console.log('═══════════════════════════════════════════════════════');
console.log(`  Schema / Bounds Errors  : ${findings.schema_errors.length}`);
console.log(`  Duplicates              : ${findings.duplicates.length}`);
console.log(`  zh-TW Language Issues   : ${findings.zh_tw_issues.length}`);
console.log(`  English CJK Leak Issues : ${findings.english_issues.length}`);
console.log(`  Missing Google Place ID : ${findings.missing_google_place_id.length}`);
console.log(`  Search-Fallback Tabelog : ${findings.non_exact_tabelog_urls.length}`);
if (RUN_PLACES) {
  const gp = findings.google_places_checks;
  console.log(`  Google Places Checked   : ${gp.checked} (Operational: ${gp.operational}, Closed/Flagged: ${gp.closed_or_flagged.length}, Drift >200m: ${gp.coord_drift_gt_200m.length}, Not Found: ${gp.not_found.length})`);
}
if (CHECK_URLS) {
  console.log(`  URLs Checked            : ${findings.url_checks.checked} (Broken/Timeout: ${findings.url_checks.broken.length})`);
}
console.log('═══════════════════════════════════════════════════════\n');

if (WRITE_REPORTS) {
  const jsonPath = path.join(OUT_DIR, 'audit-report.json');
  const mdPath = path.join(OUT_DIR, 'audit-summary.md');
  fs.writeFileSync(jsonPath, JSON.stringify(findings, null, 2), 'utf8');

  const md = [
    `# Japan Dining & Café Audit Summary`,
    ``,
    `- **Audited At:** ${findings.audited_at}`,
    `- **Dataset:** \`${INPUT_FILE}\` (${findings.audited_count} of ${findings.total_dataset} venues)`,
    `- **Schema / Bounds Errors:** ${findings.schema_errors.length}`,
    `- **Duplicates:** ${findings.duplicates.length}`,
    `- **zh-TW Language Issues:** ${findings.zh_tw_issues.length}`,
    `- **English CJK Leaks:** ${findings.english_issues.length}`,
    `- **Missing Google Place IDs:** ${findings.missing_google_place_id.length}`,
    `- **Tabelog Search-Fallback URLs:** ${findings.non_exact_tabelog_urls.length}`,
    ``
  ];

  if (findings.zh_tw_issues.length) {
    md.push(`## zh-TW Compliance Issues (${findings.zh_tw_issues.length})`, ``);
    for (const x of findings.zh_tw_issues.slice(0, 50)) {
      md.push(`- **[${x.id}] ${x.name}** (\`${x.field}\`): ${x.issue} — _${x.snippet}_`);
    }
    md.push(``);
  }
  if (findings.google_places_checks.closed_or_flagged.length) {
    md.push(`## Closed or Flagged Venues (${findings.google_places_checks.closed_or_flagged.length})`, ``);
    for (const x of findings.google_places_checks.closed_or_flagged) {
      md.push(`- **[${x.id}] ${x.name}**: \`${x.status}\` (matched: ${x.matched_name || 'n/a'})`);
    }
    md.push(``);
  }
  if (findings.google_places_checks.coord_drift_gt_200m.length) {
    md.push(`## Coordinate Drift > 200m (${findings.google_places_checks.coord_drift_gt_200m.length})`, ``);
    for (const x of findings.google_places_checks.coord_drift_gt_200m) {
      md.push(`- **[${x.id}] ${x.name}**: ${x.drift_meters}m drift (matched: ${x.matched_name}) — ${x.google_address || ''}`);
    }
    md.push(``);
  }
  if (findings.url_checks.broken.length) {
    md.push(`## Broken / Unreachable URLs (${findings.url_checks.broken.length})`, ``);
    for (const x of findings.url_checks.broken) {
      md.push(`- **[${x.id}] ${x.name}** (\`${x.field}\`): ${x.status || x.error} — ${x.url}`);
    }
    md.push(``);
  }

  fs.writeFileSync(mdPath, md.join('\n'), 'utf8');
  console.log(`Reports written to ${jsonPath} and ${mdPath}`);
}
