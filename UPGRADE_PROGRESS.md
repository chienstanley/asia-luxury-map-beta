# Asia Luxury Map — Bilingual Content & Audit Progress

**Last Updated:** 2026-12-19  
**Hotels & Seasonal Guides:** **378 / 378 hotels** (**756 bilingual JSON files**, 100% synced across `public/data.js`, `public/hotels-database.json`, `public/seasonal/guides/`, and `public/seasonal/guides-zh/`)  
**Japan Dining Layer:** **598 venues** (`10001..10606`, 22 cuisine categories, 35 verified vegan/vegetarian/veg-on-request venues, `598 / 598` verified `google_place_id`, `598 / 598` Japan Post Kanji `address_ja`)

## Hotels by Country (378 Total — 100% Bilingual Guides Complete)
- [x] **Japan** — 180 / 180 hotels (including `#405 TOMI. Ginza` & `#406 HOTEL THE MITSUI HAKONE`)
- [x] **Thailand** — 82 / 82 hotels
- [x] **Singapore** — 23 / 23 hotels
- [x] **South Korea** — 19 / 19 hotels
- [x] **Indonesia** — 18 / 18 hotels
- [x] **Taiwan** — 16 / 16 hotels
- [x] **Malaysia** — 15 / 15 hotels
- [x] **Vietnam** — 10 / 10 hotels
- [x] **Philippines** — 9 / 9 hotels
- [x] **Cambodia** — 4 / 4 hotels
- [x] **Laos** — 1 / 1 hotels
- [x] **Bhutan** — 1 / 1 hotels

## Data Audit & P0 Pre-Production Status
- [x] **Hotels Local Qwen Pass 1 & 2 + Taiwan Localization Audit:** Complete (all 378 hotels have `address_local`, `nameZh`, `cityZh`, `highlightZh`).
- [x] **Hotels Google Places + Qwen4 Audit (`scripts/places_audit_hotels.py` + `qwen_audit.py`):** Completed 2026-12-18 — `365 / 378` verified `google_place_id` merged (100% of open, Google-indexed, non-Vietnam single-property hotels), 0 closures, 96 hotel records fixed, 10 Vietnam hotels URL-verified (`#165` fixed).
- [x] **Japan Restaurants Audit (`10001..10606`):** `598 / 598` (100%) have verified `google_place_id` and recomputed `nearby_hotels` proximity links.
- [x] **P0.3 Kanji `address_ja` Backfill on Newer Restaurants:** Completed 2026-12-19 — **`598 / 598` (100%)** populated with official Japan Post Kanji addresses (`〒XXX-XXXX ...`).
- [x] **P0.2 Cloud-Sync Trip Spine (`baseHotels` + `bookings`):** Completed 2026-12-19 — `firebase-blueprint.json`, `firestore.rules` (linted & deployed), `src/firebaseCloud.ts`, `public/script.js`, and `public/dining.js` sync My Hotel + reservation statuses (+ optional `bookingDate` & `mealPeriod`).
- [x] **P0.1 Trip Concierge GitHub Pages Proxy & Offline Fallback:** Completed & Deployed 2026-12-19 — Cloudflare Worker (`workers/concierge-proxy/`) live at `https://asia-luxury-concierge.luxury-travel.workers.dev/api/concierge` (wired into `public/concierge.js` with CORS for `https://chienstanley.github.io`) + automatic client-side **Offline / Local Guide Match** fallback with **Retry AI**.
- [x] **P1.1 Two-Mode UX Elevation (On-Trip Today Bottom Sheet):** Completed 2026-12-19 — 1-tap `On Trip` entry on map toolbar + Peek/Expanded `#ontrip-sheet` with pinned Base Hotel + 1-tap Taxi Card, Today & upcoming Booked/Requested tables, Nearby Right Now matches, and 1-tap `Walk-in Open Now`.
- [x] **P1.2 Offline PWA & Split Dining Payload:** Completed 2026-12-19 — `scripts/build_dining_chunks.mjs` (`664 KB` raw / `138 KB` gzip index, -77% initial payload + 8 lazy regional detail chunks) + `vite-plugin-pwa` Service Worker precaching, runtime map-tile/guide caching, offline status banner, and 1-tap **Save Offline Trip Pack**.
- [x] **P1.3 CSS Cascade Consolidation, Stub Cleanup & SEO Refresh:** Completed 2026-12-19 — Consolidated `index.html` inline `<style>` (534 lines) into `public/atlas-base.css`, removed unused React template stubs (`src/App.tsx`, `src/main.tsx`, `src/index.css`), updated `index.html` & `metadata.json` SEO/OG/Twitter/JSON-LD for 378 hotels + 598 Japan dining venues, and added `scripts/build_sitemap.mjs` regenerating `public/sitemap.xml` with 978 URLs.

