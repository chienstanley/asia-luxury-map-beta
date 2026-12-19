#!/usr/bin/env node
/**
 * Regenerates public/sitemap.xml from the canonical hotel & Japan dining datasets.
 *
 * Usage:
 *   node scripts/build_sitemap.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const BASE_URL = 'https://chienstanley.github.io/asia-luxury-map/';
const TODAY = '2026-12-19';

const hotelsRaw = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/hotels-database.json'), 'utf8'));
const hotels = Array.isArray(hotelsRaw) ? hotelsRaw : hotelsRaw.hotels || hotelsRaw.properties || [];

const diningRaw = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/dining/japan-index.json'), 'utf8'));
const restaurants = Array.isArray(diningRaw) ? diningRaw : diningRaw.restaurants || [];

const sortedHotels = [...hotels].sort((a, b) => Number(a.id) - Number(b.id));
const sortedRestaurants = [...restaurants].sort((a, b) => Number(a.id) - Number(b.id));

const lines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  `  <url><loc>${BASE_URL}</loc><lastmod>${TODAY}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>`,
  `  <url><loc>${BASE_URL}?lang=zh-TW</loc><lastmod>${TODAY}</lastmod><changefreq>weekly</changefreq><priority>0.9</priority></url>`,
];

for (const h of sortedHotels) {
  const id = Number(h.id);
  if (!Number.isInteger(id) || id <= 0) continue;
  const priority = (h.michelinKeys >= 2 || h.michelin_keys >= 2) ? '0.8' : '0.7';
  lines.push(
    `  <url><loc>${BASE_URL}?hotel=${id}</loc><lastmod>${TODAY}</lastmod><changefreq>monthly</changefreq><priority>${priority}</priority></url>`
  );
}

for (const r of sortedRestaurants) {
  const id = Number(r.id);
  if (!Number.isInteger(id) || id <= 0) continue;
  const isApex =
    r.pillar === 1 ||
    r.michelin_stars >= 2 ||
    r.tabelog_award === 'gold';
  const priority = isApex ? '0.8' : '0.7';
  lines.push(
    `  <url><loc>${BASE_URL}?restaurant=${id}</loc><lastmod>${TODAY}</lastmod><changefreq>monthly</changefreq><priority>${priority}</priority></url>`
  );
}

lines.push('</urlset>');
lines.push('');

const outPath = path.join(ROOT, 'public/sitemap.xml');
fs.writeFileSync(outPath, lines.join('\n'), 'utf8');
console.log(
  `Wrote ${outPath}: 2 root + ${sortedHotels.length} hotels + ${sortedRestaurants.length} restaurants = ${2 + sortedHotels.length + sortedRestaurants.length} URLs`
);
