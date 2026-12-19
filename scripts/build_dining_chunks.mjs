#!/usr/bin/env node
/**
 * Splits public/restaurants-database-japan.json (~2.5 MB) into:
 *   1. public/dining/japan-index.json          — compact minified map/filter/taxi index
 *   2. public/dining/details/<region>.json     — per-region lazy detail chunks (keyed by id)
 *   3. public/dining/manifest.json             — chunk manifest & build metadata
 *
 * Canonical source remains public/restaurants-database-japan.json for all audit scripts.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const sourcePath = path.join(rootDir, 'public', 'restaurants-database-japan.json');
const outDir = path.join(rootDir, 'public', 'dining');
const detailsDir = path.join(outDir, 'details');

const INDEX_FIELDS = [
  'id',
  'type',
  'country',
  'region',
  'pillar',
  'name',
  'japanese_name',
  'nameZh',
  'prefecture',
  'prefecture_zh',
  'city',
  'city_zh',
  'neighborhood',
  'neighborhood_zh',
  'address',
  'address_ja',
  'address_exact',
  'lat',
  'lng',
  'cuisine_category',
  'cuisine_type',
  'cuisine_zh',
  'price_range',
  'estimated_budget_jpy',
  'michelin_stars',
  'michelin_award',
  'michelin_green_star',
  'tabelog_score',
  'tabelog_award',
  'tabelog_chefs_gold',
  'booking_difficulty',
  'booking_platforms',
  'meal_periods',
  'closed_days',
  'dietary_tier',
  'dietary_options',
  'google_place_id',
];

const DETAIL_FIELDS = [
  'description',
  'description_zh',
  'signature_dishes',
  'signature_dishes_zh',
  'suitable_for',
  'booking_strategy',
  'booking_strategy_zh',
  'family_and_children_policy',
  'family_and_children_policy_zh',
  'practical_notes',
  'practical_notes_zh',
  'dietary_note',
  'dietary_note_zh',
  'google_maps_url',
  'reservation_url',
  'platform_urls',
  'website',
  'tabelog_url',
  'michelin_url',
  'nearby_hotels',
  'nearby_hotel_ids',
];

function pickFields(obj, fields) {
  const out = {};
  for (const key of fields) {
    const val = obj[key];
    if (val === undefined || val === null) continue;
    out[key] = val;
  }
  return out;
}

const rawText = fs.readFileSync(sourcePath, 'utf8');
const restaurants = JSON.parse(rawText);
if (!Array.isArray(restaurants)) {
  throw new Error('Expected restaurants-database-japan.json to be an array');
}

fs.mkdirSync(detailsDir, { recursive: true });

const indexRecords = [];
const detailsByRegion = new Map();

for (const r of restaurants) {
  const region = (r.region && typeof r.region === 'string') ? r.region.trim() : 'japan-other';
  const idx = pickFields(r, INDEX_FIELDS);
  idx.region = region;
  indexRecords.push(idx);

  if (!detailsByRegion.has(region)) {
    detailsByRegion.set(region, {});
  }
  detailsByRegion.get(region)[String(r.id)] = pickFields(r, DETAIL_FIELDS);
}

const indexPath = path.join(outDir, 'japan-index.json');
const indexJson = JSON.stringify(indexRecords);
fs.writeFileSync(indexPath, indexJson, 'utf8');

const regionsManifest = {};
let totalDetailBytes = 0;

for (const [region, mapObj] of [...detailsByRegion.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
  const filename = `${region}.json`;
  const filePath = path.join(detailsDir, filename);
  const content = JSON.stringify(mapObj);
  fs.writeFileSync(filePath, content, 'utf8');
  const byteLen = Buffer.byteLength(content, 'utf8');
  totalDetailBytes += byteLen;
  regionsManifest[region] = {
    file: `details/${filename}`,
    count: Object.keys(mapObj).length,
    bytes: byteLen,
  };
}

const manifest = {
  version: '20261219c',
  total: restaurants.length,
  indexFile: 'japan-index.json',
  indexBytes: Buffer.byteLength(indexJson, 'utf8'),
  regions: regionsManifest,
};

fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');

const origBytes = Buffer.byteLength(rawText, 'utf8');
const savedPct = Math.round((1 - manifest.indexBytes / origBytes) * 100);
console.log(
  `Built dining chunks: ${restaurants.length} venues | source ${(origBytes / 1024).toFixed(1)} KB -> index ${(manifest.indexBytes / 1024).toFixed(1)} KB (-${savedPct}%) + ${detailsByRegion.size} region detail chunks (${(totalDetailBytes / 1024).toFixed(1)} KB total)`
);
