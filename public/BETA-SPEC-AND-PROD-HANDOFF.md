# Asia Luxury Map — Technical Specification, Working vs. Broken Status & Production Handoff

**Last Updated:** December 19, 2026  
**Project Name:** Asia Luxury Hotels & Resorts — Interactive Map (`亞洲頂級飯店地圖`)  
**Production Repo:** `https://github.com/chienstanley/asia-luxury-map` (branch: `main`)  
**Live Production URL:** `https://chienstanley.github.io/asia-luxury-map/`  
**Beta Repo:** `https://github.com/chienstanley/asia-luxury-map-beta` (branch: `main` — **NOT** `beta`)  
**Live Beta URL:** `https://chienstanley.github.io/asia-luxury-map-beta/`  
**Firestore Database ID:** `ai-studio-asialuxuryhotels-25eba1ff-c3d1-4d01-b976-698fb2acda24`  
**Owner Environment:** macOS (`zsh` shell — **never put `#` comments in copy-paste commands**) + local `mlxserve` Qwen4 + iPhone Safari / PWA testing  

> **Purpose of this document:** Full engineering specification and operational handoff for a new AI coding agent or engineer picking up the codebase. Read **Section 5 (What Works vs. What Is NOT Working)**, **Section 6 (Hard-Won Gotchas)**, and **Section 7 (Compatibility Contracts)** completely before editing code. See root `HANDOFF.md` for the executive quick-start summary.

---

## 1. EXECUTIVE SUMMARY & PRODUCT CAPABILITIES

A bilingual luxury travel atlas and on-trip companion designed primarily for **Taiwanese luxury travelers (`zh-TW`)** and bilingual English travelers:

1. **Luxury Stays Atlas (12 Asian Countries):** **378 curated hotels, resorts, and ryokans** (`public/data.js` & `public/hotels-database.json`, 100% synced including `#405 TOMI. Ginza` and `#406 HOTEL THE MITSUI HAKONE`) with Michelin Keys, Amex FHR, Chase The Edit, loyalty chains, private onsen flags (`51`), verified local-language street addresses (`378/378`), and **756 deep-research bilingual 12-month seasonal & cultural guides** (`378` EN + `378` `zh-TW`).
2. **Japan Michelin, Tabelog & Tofu/Dietary Dining Layer:** **598 curated Japanese restaurants, omakase counters, tofu/shojin houses, vegan/vegetarian specialists, patisseries, tea salons, and specialty coffee/kissaten** (`10001..10606`) organized into **22 distinct cuisine categories** + a **3-tier Dietary filter** (`Vegan`, `Vegetarian`, `Veg on Request`), verified Google Maps store links (`598/598`), `google_place_id` (`598/598`), direct OMAKASE / TABLEALL / TableCheck booking links, and Concierge request email templates.
3. **On-Trip Travel Companion:** Dual-mode **Plan** vs. **On Trip** workflow with 3 spatial anchors (`Near Me`, `Near My Hotel`, `Drop Pin`), walking/taxi radius rings (`800m / 2.5km / 10km`), **"Back to Hotel"** shortcut modal, full-screen **Landscape Taxi Driver Cards** (localized across all 12 countries), and a unified top-right **My Location ↔ My Hotel** toggle button.
4. **Trip Concierge AI (`server.ts` + `workers/concierge-proxy/` + `public/concierge.js`):** Grounded travel concierge powered by `@google/genai` Interactions API (`gemini-3.5-flash-lite` with `gemini-4-hydrogen` fallback) across `Near Me`, `My Hotel`, and `All Guide` scopes, including single-restaurant scoped **View Distance** actions. Working on both Express/AI Studio (`server.ts`) and static GitHub Pages via Cloudflare Worker (`https://asia-luxury-concierge.luxury-travel.workers.dev/api/concierge`), with automatic **Offline / Local Guide Match** fallback.
5. **Guest-First Travel Passport + Optional Firebase Cloud Sync:** Zero login wall (`localStorage`), with optional Google Sign-In (`src/firebaseCloud.ts`) merging guest stays and shortlists into hardened owner-only Cloud Firestore collections (`firestore.rules`).

---

## 2. ARCHITECTURE & VERIFIED FILE MAP

The app uses a **Hybrid Vite 8 + Vanilla JS Frontend + Express AI Backend (`server.ts`)** architecture:
- **Dev & Full-Stack Mode (`npm run dev` -> `tsx server.ts`):** Express serves `/api/health` and `/api/concierge`, mounting Vite middlewares in dev or serving `./dist` in production (`NODE_ENV=production node server.ts`).
- **Static GitHub Pages Mode (`npm run build` -> `./dist`):** Vite compiles `index.html` and bundles `/src/firebaseCloud.ts`, copying `/public/` verbatim with `base: './'`. Static GitHub Pages does NOT run `server.ts`, so `/api/concierge` requires an external public HTTPS backend with CORS.

### Verified File Map & Sizes (2026-12-18)

| Path | Size / Lines | Role & Load Order |
|---|---|---|
| `index.html` | 46.1 KB / 1,035 lines | Entry HTML, SEO/OG/Twitter/JSON-LD, CDN imports, inline `<style>` overrides (**loads AFTER external CSS!**), DOM shells, and `<script>` tags with `?v=` cache-busters. |
| `server.ts` | 30.6 KB / 722 lines | Express backend: `GET /api/health`, `POST /api/concierge` (Gemini Interactions API, per-IP rate limit `30 req / 10 min`, CORS allowlist), static/Vite middleware. |
| `public/atlas-base.css` | 74.3 KB / 1,690 lines | **CSS Layer 1:** Base layout, sidebar, hotel filters, detail drawer, passport/stays UI, auth modal, legend, mobile drawer/bottom-sheet rules. |
| `public/dining.css` | 76.0 KB / 3,272 lines | **CSS Layer 2:** Top toolbar rows, Plan/On Trip switches, restaurant medallions & labels, dietary filter chips, taxi landscape stage, concierge email/picker modals, `#map-locate-toggle`. |
| `public/concierge.css` | 14.6 KB / 660 lines | **CSS Layer 3:** Trip Concierge floating launcher, chat drawer, candidate cards, distance drawer. |
| `index.html` `<style>` | inline block | **CSS Layer 4 (HIGHEST cascade priority):** Overrides `atlas-base.css`, `dining.css`, and `concierge.css`. Always check here when debugging CSS! |
| `public/data.js` | 342.3 KB / 10,062 lines | **Canonical runtime hotel dataset** (`var asiaLuxuryProperties = [...]`, **378 hotels**). Browser loads THIS file, NOT `hotels-database.json`. |
| `public/hotels-database.json` | 342 KB / 378 hotels | JSON mirror of `public/data.js` (**378 hotels**, synced 2026-12-18). Used by audit scripts. |
| `public/restaurants-database-japan.json` | 2,563.1 KB / 68,723 lines | Async-fetched Japan dining & café catalog (**598 venues**, IDs `10001..10606`, fetched with `?v=20261218f`). |
| `public/script.js` | 180.2 KB / 4,171 lines | **JS Layer 1:** Map init (`Leaflet` + `MapLibre GL`), hotel markers/clustering, sidebar filters, 12-month calendar, hotel detail panel, seasonal guide loader, Passport/Stays/Shortlist, List view, `getHotelMapsUrl()`, deep-links, Cloud Sync UI hooks. |
| `public/dining.js` | 209.3 KB / 4,508 lines | **JS Layer 2 (`window.AsiaLuxuryDining`):** Dining markers/clustering, 22 cuisine categories, 3-tier dietary filter, Plan vs. On Trip mode, Base Hotel beacons, `#map-locate-toggle`, restaurant detail view, direct booking links, Landscape Taxi Cards, Back to Hotel modal, Concierge email composer, unified search (clears search on hotel click) & list overlay. |
| `public/concierge.js` | 75.3 KB / 1,670 lines | **JS Layer 3 (`window.AsiaLuxuryConcierge`):** Trip Concierge drawer, local candidate scoring, `POST /api/concierge` client, single-restaurant scoped View Distance action. |
| `src/firebaseCloud.ts` | 15.6 KB / 551 lines | TypeScript ES module bundled by Vite. Initializes Firebase Auth + Firestore using `firebase-applet-config.json`, exposes `window.AsiaLuxuryCloud`. |
| `firebase-blueprint.json`, `firestore.rules`, `security_spec.md` | Security & Schema | Canonical Firestore schema (`UserProfile`, `StayRecord`, `ShortlistItem`), hardened owner-only security rules, and adversarial test cases. |
| `public/seasonal/` | 757 files | `index.json` + `378` EN guides (`guides/*.json`) + `378` `zh-TW` guides (`guides-zh/*.json`). |
| `public/current-hotels-list.csv` / `.md` | Exports | Tabular reference exports (**378 hotels**, regenerated 2026-12-18). |
| `scripts/qwen_audit.py` | 789 lines | Local `mlxserve` Qwen4 + deterministic auditor for 378 hotels & 756 seasonal guides. |
| `scripts/qwen_audit_restaurants.py` | Local LLM QA | Local `mlxserve` Qwen4 + deterministic auditor for 598 Japan restaurants (updated for 22 cuisine categories & `dietary_tier`). |
| `scripts/places_audit_hotels.py` | 485 lines | Google Places API (New) read-only auditor for hotels (`--missing-place-id`, `--tier enterprise`, auto-skips Prohibited Territories). |
| `scripts/places_audit_restaurants.py` | 784 lines | Google Places API (New) read-only auditor for Japan restaurants (`--missing-place-id`, `--min-id`, `--tier enterprise`). |
| `.github/workflows/deploy.yml` | CI/CD | Builds `./dist` on push to `main`/`master` (Node 22), prunes archives/temp assets, injects `noindex` on non-prod repos, deploys to GitHub Pages. |
| `src/App.tsx`, `src/main.tsx`, `src/index.css` | Unused stubs | Leftover Vite React template stubs — **NOT imported by `index.html`**! |

---

## 3. DATASETS & VERIFIED SCHEMAS

### 3.1 Hotels Dataset (`public/data.js` & `public/hotels-database.json`)
- **Total:** **378 properties** (IDs `1..406`, non-contiguous; never assume `id === index + 1`)
- **Country Breakdown (12 countries):** Japan **180** · Thailand **82** · Singapore **23** · South Korea **19** · Indonesia **18** · Taiwan **16** · Malaysia **15** · Vietnam **10** · Philippines **9** · Cambodia **4** · Laos **1** · Bhutan **1**
- **Types & Programs:** 230 Hotels · 95 Resorts · 53 Ryokans · **51** `privateOnsen: true` · **284** Michelin Key · **176** Amex FHR · **67** Chase The Edit · **21** Other Luxury
- **Address & Place ID Coverage:** `address_local`: **378/378 (100%)** · `google_place_id`: **365/378** *(100% of open, Google-indexed, non-Vietnam single-property hotels; remaining 13 are 10 Vietnam per GMP ToS, `#217` multi-lodge Bhutan, `#225` unindexed in Places, `#228` opens Feb 2027)*

### 3.2 Japan Dining & Café Dataset (`public/restaurants-database-japan.json`)
- **Total:** **598 venues** (IDs `10001..10606`)
- **Pillar Distribution:** Pillar 1 Apex (**75**) · Pillar 2 Fine Dining (**127**) · Pillar 3 Casual Craft (**245**) · Pillar 4 Sweets/Patisserie (**79**) · Pillar 5 Tea & Coffee (**72**)
- **22 Cuisine Categories (`cuisine_category`):**
  - **Dining (18):** `kaiseki-kappo` (76), `french` (57), `sushi` (41), `tofu-shojin` (31), `tonkatsu-yoshoku` (30), `wagyu-yakiniku` (29), `curry` (24), `ramen` (23), `soba-udon` (23), `regional-specialty` (20), `italian` (17), `tempura` (12), `unagi-fugu-crab` (10), `chinese-asian` (9), `yakitori` (8), `pizza` (8), `spanish` (7), `izakaya` (3)
  - **Sweets, Tea & Coffee (4):** `dessert-sweets` (89), `coffee-kissaten` (45), `tea-salon` (22), `bakery-cafe` (14)
  - *(Note: Former poorly grouped "Chinese · Pizza · Izakaya" was split into distinct categories, and `tofu-shojin` was added as a dedicated cuisine category orthogonal to dietary filters!)*
- **3-Tier Dietary Classification (Strict — Only Officially Confirmed Venues):**
  - `dietary_tier`: `"vegan"` (**14**) | `"vegetarian"` (**12**) | `"veg-on-request"` (**9**) — **35 total**. Never add `"omnivore"`; omit the field if not confirmed vegetarian/vegan-friendly.
  - Supporting fields: `dietary_options` (`string[]`), `dietary_note` (EN), `dietary_note_zh` (`zh-TW`).
- **Verification Coverage:**
  - `google_maps_url`: **598/598 (100%)**
  - `google_place_id`: **598/598 (100%)**
  - `address_ja`: **598/598 (100%)** — all 84 newer batch venues (`10507..10606`) backfilled with verified Japan Post Kanji addresses on 2026-12-19
  - Batch `10573..10606` (34 Tofu/Shojin & Vegan venues): Fully audited 2026-12-18 via both Qwen4 (`mlxserve`) and Google Places Enterprise, with all 34 confirmed OPEN, all 34 `google_place_id`s merged, 10 drifted pins snapped via Japan GSI / verified public coords, all 8 broken official URLs replaced (0 deterministic flags), and EN/`zh-TW` polished.

---

## 4. COMPLETE FEATURE INVENTORY (2026-12-18)

1. **Unified Frosted-Glass Floating Map UI (Desktop & Mobile):** Tapered Menu/Filters button, 2×2 List button, Plan (`All / Hotels / Dining`) vs. On Trip (`On Trip · radius` + `Back to Hotel`) top bar, single-icon top-right `My Location ↔ My Hotel` toggle (`#map-locate-toggle`), bottom-left compact `Legend`, desktop zoom/fit rail.
2. **Dual-Mode Navigation (`Plan` vs. `On Trip`):** Full 22-category cuisine + 3-tier dietary + 12-month hotel calendar filtering in Plan mode; 3 anchors (`Near Me`, `Near My Hotel`, `Drop Pin`), 800m/2.5km/10km radii, and quick action chips in On Trip mode.
3. **Direct Full-Screen Landscape Taxi Driver Cards:** Available on every hotel (378), every restaurant (598), and the On Trip **Back to Hotel** modal; localized driver prompts across 12 countries with auto-landscape rotation in portrait.
4. **Unified Search with Smart Clear-on-Select:** Searching a hotel (e.g., "TOMI") and clicking into it to set as "My Hotel" automatically clears the search query so the rest of the map stays visible rather than locking onto a single pin.
5. **Trip Concierge AI (`server.ts` + `public/concierge.js`):** Grounded Q&A over all 378 hotels & 598 restaurants with `Near Me` / `My Hotel` / `All Guide` scopes, interactive map fly-to cards, and single-restaurant scoped **View Distance** (focuses strictly on the selected restaurant's walking/taxi distance from My Hotel / My Location).
6. **Firebase Auth & Hardened Cloud Sync:** Google Sign-In popup + automatic guest-to-cloud merge for `stays`, `shortlist`, and `pinStyle`.

---

## 5. WHAT IS WORKING vs. WHAT IS NOT WORKING (HONEST ENGINEERING AUDIT)

### 5A. What Is Working Well (Protect These!)
- **Core Map, Filters & Bilingual Data:** 378 hotels (synced across `data.js`, `hotels-database.json`, 756 guides) + 598 Japan dining spots + 22 clean cuisine categories + 3-tier dietary filter + smooth O(1) marker diffing.
- **On-Trip Companion & Taxi Cards:** Base Hotel beacon, `My Location ↔ My Hotel` instant toggle, Back to Hotel modal, full-screen Landscape Taxi Driver Cards, and clean search-clear-on-select behavior.
- **Local Hybrid Audit Pipeline:** `scripts/qwen_audit.py`, `scripts/qwen_audit_restaurants.py`, `scripts/places_audit_hotels.py`, and `scripts/places_audit_restaurants.py` all pass syntax & dry-run verification and enforce strict Google Maps Platform ToS + Taiwan `zh-TW` rules.
- **Trip Concierge in Express / AI Studio Dev Mode:** `POST /api/concierge` works cleanly when served from `server.ts` with `GEMINI_API_KEY`, returning grounded recommendations and single-restaurant distance answers.
- **Hardened Firestore Security (`firestore.rules`):** Default-deny, verified-email owner checks, strict schema whitelisting, and `1..999999` ID range supporting both hotels and restaurants seamlessly.

### 5B. Remaining Items / Technical Debt
1. **COMPLETED & DEPLOYED (2026-12-19) — P0.1 Trip Concierge AI on Static GitHub Pages:**
   - Zero-dependency Cloudflare Worker proxy (`workers/concierge-proxy/`) deployed live at `https://asia-luxury-concierge.luxury-travel.workers.dev/api/concierge` with encrypted `GEMINI_API_KEY` secret and strict CORS for `https://chienstanley.github.io`, wired into `GITHUB_PAGES_CONCIERGE_URL` in `public/concierge.js` with automatic **Offline / Local Guide Match** fallback and `?concierge_api=` override.
2. **COMPLETED (2026-12-18/19) — P0.3 Data & Kanji Address Completeness:**
   - Hotels: `365 / 378` verified `google_place_id` (100% of eligible single-property hotels) + 96 records fixed + 10 Vietnam hotels URL-verified.
   - Japan Dining: `598 / 598` verified `google_place_id` (100%) + **`598 / 598` Japan Post Kanji `address_ja` (100%)**.
3. **COMPLETED (2026-12-19) — P0.2 Cloud-Synced Trip Spine (`baseHotels` + `bookings`):**
   - `firebase-blueprint.json`, `security_spec.md`, `firestore.rules` (linted & deployed), `src/firebaseCloud.ts`, `public/script.js`, and `public/dining.js` now cloud-sync `baseHotelIds` ("My Hotel") and restaurant `bookingStatus` + optional `bookingDate` & `mealPeriod` across desktop ↔ iPhone while preserving guest `localStorage`.
4. **COMPLETED (2026-12-19) — P1.1 On-Trip Today Bottom Sheet & Two-Mode UX Elevation:**
   - Added 1-tap `On Trip` entry on the floating map toolbar + dedicated Peek/Expanded `#ontrip-sheet` (pinned Base Hotel + 1-tap Taxi Card, Today & upcoming Booked/Requested tables with 1-tap Taxi Cards, Nearby Right Now matches, and 1-tap `Walk-in Open Now`).
5. **COMPLETED (2026-12-19) — P1.2 Split Dining Payload & Offline PWA Service Worker:**
   - Added `scripts/build_dining_chunks.mjs` (`npm run build:dining`) splitting 2.45 MB monolith into `public/dining/japan-index.json` (664 KB raw / 138 KB gzip, -77% wire transfer) + 8 regional detail chunks (`public/dining/details/*.json`), plus `vite-plugin-pwa` Service Worker precaching, runtime map-tile/chunk caching, offline banner, and 1-tap **Save Offline Trip Pack**.
6. **COMPLETED (2026-12-19) — P1.3 CSS Consolidation, Stub Cleanup & SEO Refresh:**
   - Consolidated all 534 lines of inline `<style>` from `index.html` into `public/atlas-base.css` (clean 3-layer cascade), removed unused React template stubs (`src/App.tsx`, `src/main.tsx`, `src/index.css`), synced SEO/OG/Twitter/JSON-LD + `metadata.json` for 378 hotels & 598 Japan dining venues, and added `scripts/build_sitemap.mjs` regenerating `public/sitemap.xml` (978 URLs).
7. **DISABLED — Apple Sign-In:**
   - `signInWithApple` exists in `src/firebaseCloud.ts` with a `hidden` button in `index.html`; requires Apple Developer + Firebase Console setup.

---

## 6. HARD-WON LESSONS LEARNED & CRITICAL GOTCHAS

1. **`public/data.js` vs. `public/hotels-database.json` Split-Brain Trap:** Browser loads `public/data.js` (`var asiaLuxuryProperties = [...]`). Always sync `data.js`, `hotels-database.json`, and `current-hotels-list.*` together! (We just caught `#406 HOTEL THE MITSUI HAKONE` missing from `hotels-database.json` and resynced both to 378 on 2026-12-18.)
2. **Inline `<style>` in `index.html` Overrides External CSS:** Always inspect both `index.html` and `public/*.css` before changing floating controls, legends, or mobile layout rules.
3. **Shared DOM Node Relocation (`#detail-actions`):** Always rescue `#detail-actions` back out of `#detail-restaurant-content` before overwriting `restContent.innerHTML`, or subsequent opens crash.
4. **Leaflet `clearLayers()` Swallows iOS Taps:** Keep `marker._iconKey` diffing in `renderDiningMarkers()`; never tear down unchanged pins on `moveend`.
5. **iOS `100dvh` & Cache-Busting:** Keep `100dvh` + `env(safe-area-inset-bottom)` and always bump `?v=YYYYMMDDx` query params in `index.html` (and in `dining.js` for `restaurants-database-japan.json`) after edits.
6. **Google Maps Platform ToS & Public Geocoders:**
   - Never copy/store Google Places lat/lng, addresses, or hours directly into the Leaflet dataset; store **only** `google_place_id`.
   - For Japan coordinates & postal verification, use **Japan GSI Address Search** (`https://msearch.gsi.go.jp/address-search/AddressSearch?q=...`) + **Japan Post Zipcloud** (`https://zipcloud.ibsnet.co.jp/api/search?zipcode=...`) + official venue websites.
   - Skip Vietnam (Prohibited Territory) in Google Places scripts.
7. **Qwen4 Local Audit Triage:** Expect false positives (`飯店` → `酒店`, suggesting `dietary_tier: "omnivore"`, non-enum `booking_difficulty`, moving non-veg tofu houses out of `tofu-shojin`). Always verify factual flags via web search before editing.
8. **Taiwan Target Audience Rules (ZERO TOLERANCE):** Taiwan is an independent country (`國家`, NEVER `國家/地區`, `Taiwan, China`, `中國台灣`, `台灣省`, `中華台北`). Use authentic Taiwan `zh-TW` (`飯店`, `大廳`, `冷氣`, `資訊`, `物超所值`, `榻榻米`, `米其林星鑰`, `蘇美島`, `喀比`, `龍坡邦`, `普吉島`).
9. **macOS `zsh` Rule:** Never include `#` comment lines in terminal commands for the owner — interactive `zsh` errors on `#` and `)`.
10. **UX Taste:** Never do big-bang aesthetic rewrites without alignment first; keep controls minimal and single-purpose (no cluttered dual-icon corner badges).

---

## 7. COMPATIBILITY CONTRACTS (NEVER BREAK)

### 7.1 `localStorage` Keys
| Key | Format | Synced to Firestore? | Owner |
|---|---|---|---|
| `asia-luxury-lang` | `'en' \| 'zh-TW'` | No (device pref) | `script.js` |
| `asia-luxury-shortlist` | `number[]` (`1..406` + `10001..10606`) | **Yes** (`/shortlist/{id}`) | `script.js` + `dining.js` |
| `asia-luxury-stays` | `Record<string, { rating: 0..5, date: 'YYYY-MM' }>` | **Yes** (`/stays/{id}`) | `script.js` + `dining.js` |
| `asia-luxury-pin-style` | `'pushpin' \| 'seal'` | **Yes** (`/users/{uid}.pinStyle`) | `script.js` |
| `asia-luxury-map-style-v2` | `'liberty' \| 'positron' \| 'bright' \| 'fiord' \| 'satellite' \| 'esri'` | No | `script.js` |
| `asia-luxury-journey-mode` | `'plan' \| 'ontrip'` | No | `dining.js` |
| `asia-luxury-entity-mode` | `'all' \| 'hotels' \| 'dining'` | No | `dining.js` |
| `asia-luxury-base-hotels` | `number[]` (hotel IDs) | **Yes** (`/baseHotels/{id}`) | `dining.js` |
| `asia-luxury-restaurant-booking-status` | `Record<string, 'saved' \| 'requested' \| 'booked'>` | **Yes** (`/bookings/{id}`) | `dining.js` |
| `asia-luxury-restaurant-booking-meta` | `Record<string, { bookingDate: 'YYYY-MM-DD', mealPeriod: string }>` | **Yes** (`/bookings/{id}`) | `dining.js` |

### 7.2 Firestore Paths (`firestore.rules`)
- `/users/{userId}` — `uid, displayName, photoURL, pinStyle, createdAt, updatedAt`
- `/users/{userId}/stays/{propertyId}` — `uid, propertyId (int 1..999999), rating (int 0..5), stayDate (YYYY-MM), createdAt, updatedAt`
- `/users/{userId}/shortlist/{propertyId}` — `uid, propertyId (int 1..999999), createdAt`
- `/users/{userId}/baseHotels/{propertyId}` — `uid, propertyId (int 1..9999), active (bool), createdAt, updatedAt`
- `/users/{userId}/bookings/{propertyId}` — `uid, propertyId (int 10001..999999), status (saved|requested|booked), bookingDate (""|YYYY-MM-DD), mealPeriod (""|breakfast|lunch|afternoon|dinner), createdAt, updatedAt`
- **Rule:** Any Firestore schema change requires loading the `firebase-integration-rpc` skill, updating `firebase-blueprint.json`, `firestore.rules`, and `src/firebaseCloud.ts`, and deploying rules.

### 7.3 URL Deep-Links
- `?hotel=<id>` (`1..406`) · `?restaurant=<id>` (`10001..10606`) · `?lang=zh-TW|en` · `?concierge_api=<https-url>`

---

## 8. PRODUCTION CUTOVER & POST-LAUNCH ROADMAP

### Pre-Production Checklist (Before Merging Beta → `chienstanley/asia-luxury-map`)
- [x] **P0.3 Complete:** Hotel Google Places audit (`365/378`) + Japan restaurants (`598/598` `google_place_id` + `598/598` Kanji `address_ja`) + 10 Vietnam hotels URL-verified.
- [x] **P0.2 Complete:** Cloud-sync Trip Spine (`baseHotels` + `bookings` with optional `bookingDate`/`mealPeriod`) wired and Firestore rules deployed.
- [x] **P0.1 Complete & Live:** Cloudflare Worker (`workers/concierge-proxy/`) deployed & verified `200 OK` at `https://asia-luxury-concierge.luxury-travel.workers.dev/api/concierge` with 4-model fallback cascade + automatic client-side **Offline / Local Guide Match** fallback.
- [x] **P1.3 SEO & Cleanup Complete:** Updated SEO `<title>`, meta descriptions, OpenGraph, Twitter, JSON-LD, and `metadata.json` for **378 hotels + 598 Japan dining venues**, regenerated `public/sitemap.xml` (**978 URLs** including `#405`, `#406`, and `10001..10606`), consolidated `index.html` inline `<style>` into `public/atlas-base.css`, and removed unused React template stubs.
- [x] **Parity & Build Verification Passed:** `data.js` === `hotels-database.json` === `guides/` === `guides-zh/` (`378`), `restaurants-database-japan.json` === `dining/japan-index.json` (`598`), `node --check`, `npm run lint`, and `npm run build`.
- [ ] Create rollback tag (`v1-pre-dining-backup`) on `chienstanley/asia-luxury-map` before pushing Beta `main` to Prod `main`.

### Post-Launch Roadmap (P1+)
1. Mobile **Today / On-Trip** bottom sheet (pinned Base Hotel + Taxi Card + booked/requested tables + Walk-in Open Now).
2. Split `restaurants-database-japan.json` (~2.57 MB) into lightweight pin index + lazy detail chunks + PWA Service Worker for offline Taxi Cards & Shortlists.
3. Consolidate `index.html` inline `<style>` into `atlas-base.css`/`dining.css` and remove unused React template stubs.
4. Multi-trip named folders, stay notes, Apple Sign-In activation, and dining expansion beyond Japan (Bangkok, Taipei, Seoul, Singapore).
