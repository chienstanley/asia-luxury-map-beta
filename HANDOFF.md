# Asia Luxury Map — Master Handoff & Engineering Guide for New Agents

**Last Updated:** 2026-12-19  
**Project:** Asia Luxury Hotels & Resorts — Interactive Map (`亞洲頂級飯店地圖`)  
**Production Repo:** `https://github.com/chienstanley/asia-luxury-map` (branch: `main`)  
**Live Production URL (GitHub Pages):** `https://chienstanley.github.io/asia-luxury-map/`  
**Beta Repo:** `https://github.com/chienstanley/asia-luxury-map-beta` (branch: `main` — NOT `beta`)  
**Firestore Database ID:** `ai-studio-asialuxuryhotels-25eba1ff-c3d1-4d01-b976-698fb2acda24`  
**Owner Environment:** macOS (`zsh` — **NEVER include `#` comment lines in pasted shell commands**), local `mlxserve` (`http://127.0.0.1:11234/v1` running Qwen4), iPhone Safari / PWA testing.

> **Start here in any new session:** Read Sections **1 (What Works vs. What Is NOT Working)**, **3 (Critical Gotchas)**, and **4 (Taiwan TA & Compatibility Contracts)** before modifying any code. For the deep-dive technical spec and production cutover checklist, see `public/BETA-SPEC-AND-PROD-HANDOFF.md`.

---

## 0. Current Verified Dataset & Architecture Snapshot

### Catalog Counts (Verified 2026-12-18)
- **Luxury Stays (`public/data.js` & `public/hotels-database.json` — 100% synced):** **378 properties** across **12 Asian countries** (IDs `1..406`, non-contiguous; latest additions `#405 TOMI. Ginza` and `#406 HOTEL THE MITSUI HAKONE`).
  - **Countries:** Japan (180) · Thailand (82) · Singapore (23) · South Korea (19) · Indonesia (18) · Taiwan (16) · Malaysia (15) · Vietnam (10) · Philippines (9) · Cambodia (4) · Laos (1) · Bhutan (1)
  - **Types:** 230 Hotels · 95 Resorts · 53 Ryokans (**51** with `privateOnsen: true`)
  - **Programs:** 284 Michelin Key · 176 Amex FHR · 67 Chase The Edit · 21 Other Luxury
  - **Bilingual 12-Month Seasonal Guides:** **756 JSON files** (`378` EN in `public/seasonal/guides/*.json` + `378` Taiwan `zh-TW` in `public/seasonal/guides-zh/*.json`), indexed by `public/seasonal/index.json`
  - **Local Addresses:** `378 / 378` `address_local` (100%)
  - **Google Place IDs:** `365 / 378` verified *(100% of all open, Google-indexed, non-Vietnam single-property hotels; remaining 13 are 10 Vietnam per GMP ToS, `#217` multi-lodge Bhutan, `#225` newly opened Apr 2026 unindexed in Places, and `#228` opening Feb 2027)*
- **Japan Dining, Sweets, Tea & Coffee (`public/restaurants-database-japan.json`):** **598 venues** (IDs `10001..10606`, offset ≥ `10001` so stays/shortlist IDs never collide with hotels and stay within Firestore's `1..999999` rule).
  - **Pillars:** Pillar 1 Apex (75) · Pillar 2 Fine Dining (127) · Pillar 3 Casual Craft (245) · Pillar 4 Sweets/Patisserie (79) · Pillar 5 Tea & Coffee (72)
  - **22 Distinct Cuisine Categories:** `kaiseki-kappo` (76), `french` (57), `sushi` (41), `tofu-shojin` (31), `tonkatsu-yoshoku` (30), `wagyu-yakiniku` (29), `curry` (24), `ramen` (23), `soba-udon` (23), `regional-specialty` (20), `italian` (17), `tempura` (12), `unagi-fugu-crab` (10), `chinese-asian` (9), `yakitori` (8), `pizza` (8), `spanish` (7), `izakaya` (3), plus Café/Sweets: `dessert-sweets` (89), `coffee-kissaten` (45), `tea-salon` (22), `bakery-cafe` (14)
  - **3-Tier Dietary Filter (`dietary_tier`):** **35 verified venues** — `vegan` (14), `vegetarian` (12), `veg-on-request` (9)
  - **Coverage:** `598 / 598` `google_maps_url` (100%) · `598 / 598` `google_place_id` (100%) · `598 / 598` `address_ja` (100% — Japan Post Kanji backfilled 2026-12-19)

### Runtime Architecture
- **Hybrid Vite 8 + Vanilla JS Frontend + Optional Express AI Backend (`server.ts`):**
  - **Frontend:** `index.html` (~520 lines, zero inline `<style>`) loads clean 3-layer CSS (`atlas-base.css` → `dining.css` → `concierge.css`), CDN Leaflet `1.9.4` + MapLibre GL `4.7.1` + MarkerCluster `1.5.3`, then `data.js`, `script.js`, `dining.js`, `concierge.js`, and Vite-bundled `/src/firebaseCloud.ts` + `/src/pwaRegister.ts`.
  - **Backend (`server.ts`, 722 lines):** Express server mounting Vite middlewares in dev (`npm run dev` -> `tsx server.ts`) and serving `./dist` in prod (`npm start`). Exposes `GET /api/health` and `POST /api/concierge` (server-side Gemini `@google/genai` Interactions API using `gemini-3.5-flash-lite` with `gemini-helium` fallback, per-IP rate limiting, strict CORS allowlist).
  - **Static GitHub Pages Deployment (`.github/workflows/deploy.yml`):** Builds static `./dist` (`base: './'`) on push to `main` and deploys to GitHub Pages. **Important:** GitHub Pages cannot run `server.ts` itself — see Section 1B below.

---

## 1. Status Matrix — What Is Working vs. What Is NOT Working

### A. Confirmed Working
| Area | Status | Details |
|---|---|---|
| **Interactive Spatial Map & Basemaps** | Working | Leaflet + MapLibre GL (6 basemaps: Liberty, Positron, Bright, Fiord, Satellite, Esri Street), marker clustering, hover/selection state, O(1) marker diffing (`_iconKey`), mobile `100dvh` safe-area layout. |
| **378 Hotels + 756 Seasonal Guides** | Working | Full EN & Taiwan `zh-TW` parity, 12-month travel calendar filter, Michelin Keys / FHR / Chase Edit / Onsen / Chain filters, `data.js` ↔ `hotels-database.json` ↔ `current-hotels-list.*` 100% synced (including `#406 HOTEL THE MITSUI HAKONE`). |
| **598 Japan Dining Layer** | Working | 22 split cuisine categories (including dedicated `Tofu & Shojin` and separate Chinese / Pizza / Izakaya), 3-tier Dietary filter (`Vegan`, `Vegetarian`, `Veg on Request`), booking difficulty filters, direct OMAKASE/TABLEALL/TableCheck links, Concierge request email generator, Nearby Hotels cross-links. |
| **On Trip Mode, Today Sheet & Taxi Driver Cards** | Working (P1.1 Complete) | 1-tap Plan ↔ On Trip switch from map toolbar, dedicated thumb-zone **On-Trip Today Bottom Sheet** (Peek + Expanded states with pinned Base Hotel + 1-tap Taxi Card, Today & upcoming Booked/Requested tables with 1-tap Taxi Cards, Nearby Right Now matches, and 1-tap **Walk-in Open Now**), 3 anchors (`Near Me`, `Near My Hotel`, `Drop Pin`), 800m/2.5km/10km radius rings, and full-screen Landscape Taxi Driver Cards across 12 countries. |
| **Offline PWA & Split Dining Payload** | Working (P1.2 Complete) | `vite-plugin-pwa` Service Worker precaches app shell + 378 hotels (`data.js`) + compact `public/dining/japan-index.json` (**664 KB raw / 138 KB gzip — 77% smaller** than 2.45 MB monolith), lazily hydrates 8 per-region detail chunks (`public/dining/details/*.json`), shows non-intrusive offline indicator banner, and includes 1-tap **Save Offline Trip Pack** for Airplane Mode. |
| **Unified Search & Hotel Selection UX** | Working | Selecting a hotel/restaurant from search clears the active search filter automatically so setting "My Hotel" no longer traps the map on a single searched pin. |
| **Firebase Auth & Cloud Sync (Full Trip Spine)** | Working | Google Sign-In popup (`src/firebaseCloud.ts`), automatic guest-to-cloud merge, hardened owner-only `firestore.rules` (deployed 2026-12-19) syncing `stays`, `shortlist`, `pinStyle`, **`baseHotels` ("My Hotel" Trip Spine)**, and **`bookings` (restaurant status + optional `bookingDate` & `mealPeriod`)**. |
| **Trip Concierge AI + Offline Local Guide Fallback** | Working (Express + Cloudflare Worker + Offline Fallback) | `POST /api/concierge` works on `server.ts` (dev/AI Studio) AND live on static GitHub Pages (`chienstanley.github.io`) via Cloudflare Worker `https://asia-luxury-concierge.luxury-travel.workers.dev/api/concierge`. Also supports `?concierge_api=` override and automatic **Offline / Local Guide Match** fallback with clickable venue cards + **Retry AI** when offline. |
| **Local Qwen4 & Google Places Audit Scripts** | Working | `scripts/qwen_audit.py` (hotels/guides), `scripts/qwen_audit_restaurants.py` (dining, updated for 22 categories & `dietary_tier`), `scripts/places_audit_restaurants.py` (`--missing-place-id`), and `scripts/places_audit_hotels.py` (GMP ToS-compliant, auto-skips Vietnam). |

### B. Completed P0/P1 Milestones & Remaining Roadmap Items
| Area | Status | Root Cause & Exact Next Step |
|---|---|---|
| **P0.1–P0.3 Pre-Production Blockers** | **Completed (2026-12-19)** | Cloudflare Worker live (`https://asia-luxury-concierge.luxury-travel.workers.dev/api/concierge`), full Trip Spine cloud sync (`baseHotels` + `bookings`), `365/378` hotel & `598/598` dining Place IDs, and `598/598` Japan Post Kanji `address_ja`. |
| **P1.1 Two-Mode UX Elevation (On-Trip Today Sheet)** | **Completed (2026-12-19)** | 1-tap `On Trip` entry on map bar + thumb-zone Peek/Expanded `#ontrip-sheet` (Base Hotel + Taxi Card, Today & upcoming booked/requested tables, Nearby Right Now, 1-tap `Walk-in Open Now`, anchor/radius controls). |
| **P1.2 Offline PWA & Split Dining Payload** | **Completed (2026-12-19)** | `scripts/build_dining_chunks.mjs` generates `public/dining/japan-index.json` (664 KB raw / 138 KB gzip) + 8 regional detail chunks; `VitePWA` (`vite.config.ts`) + `src/pwaRegister.ts` add Service Worker precaching, runtime tile/chunk caching, offline banner, and 1-tap **Save Offline Trip Pack**. |
| **P1.3 CSS Consolidation, Stub Cleanup & SEO Refresh** | **Completed (2026-12-19)** | Moved all 534 lines of inline `<style>` from `index.html` into `public/atlas-base.css`, deleted unused React template stubs (`src/App.tsx`, `src/main.tsx`, `src/index.css`), updated SEO/OG/Twitter/JSON-LD + `metadata.json` for 378 hotels & 598 Japan dining venues, and added `scripts/build_sitemap.mjs` (`public/sitemap.xml`: 978 URLs). |
| **Apple Sign-In** | **Disabled / Hidden** | Implemented in `src/firebaseCloud.ts` + hidden button in `index.html`, but not configured in Apple Developer Portal / Firebase Console. |

---

## 2. Repository File Map (Verified Sizes)

| Path | Size / Lines | Role |
|---|---|---|
| `index.html` | ~34 KB / ~520 lines | Entry HTML, SEO/OG/Twitter/JSON-LD (378 hotels + 598 dining), CDN imports, DOM shells, `<script>` tags with `?v=` cache-busters (zero inline `<style>`). |
| `server.ts` | 30.6 KB / 722 lines | Express + Vite dev/prod server, `GET /api/health`, `POST /api/concierge` (Gemini Interactions API + rate limit + CORS). |
| `public/atlas-base.css` | ~89 KB / ~2,225 lines | CSS Layer 1: base layout, sidebar, hotel filters, floating toolbar/clusters/legend/brand popover polish, detail panel, passport, auth modal, mobile sheets. |
| `public/dining.css` | 76.0 KB / 3,272 lines | CSS Layer 2: top floating controls, Plan/On Trip switches, dining medallions, dietary filter pills, Taxi Driver Cards, `#map-locate-toggle`. |
| `public/concierge.css` | 14.6 KB / 660 lines | CSS Layer 3: Trip Concierge drawer, quick prompts, venue cards, distance drawer styles. |
| `public/script.js` | 180.2 KB / 4,171 lines | JS Layer 1: map init, 378 hotel markers/clustering, sidebar filters, 12-month calendar, hotel detail panel, seasonal guide loader, Passport/Shortlist, deep-links, Cloud Sync UI hooks. |
| `public/dining.js` | 209.3 KB / 4,508 lines | JS Layer 2 (`window.AsiaLuxuryDining`): 598 dining markers, 22 cuisine categories, 3-tier dietary filter, Plan/On Trip mode, Base Hotel beacons, `#map-locate-toggle`, Taxi Cards, Back to Hotel, Concierge email composer, unified search & list view. |
| `public/concierge.js` | 75.3 KB / 1,670 lines | JS Layer 3 (`window.AsiaLuxuryConcierge`): Trip Concierge chat UI, candidate retrieval/scoring, single-restaurant View Distance, `/api/concierge` client. |
| `public/data.js` | 342.3 KB / 10,062 lines | **Canonical runtime hotel dataset** (`var asiaLuxuryProperties = [...]`, **378 hotels**). Browser loads THIS file! |
| `public/hotels-database.json` | 342 KB / 378 hotels | JSON mirror of `public/data.js` (synced 2026-12-18). Used by audit scripts & tooling. |
| `public/restaurants-database-japan.json` | ~2.57 MB | Async-fetched Japan dining catalog (**598 venues**, IDs `10001..10606`, `598/598` `google_place_id` + `address_ja`). Fetched with `?v=20261219a` in `public/dining.js`. |
| `public/seasonal/` | 757 files | `index.json` + 378 EN guides (`guides/*.json`) + 378 `zh-TW` guides (`guides-zh/*.json`). |
| `src/firebaseCloud.ts` | ~700 lines | Vite-bundled Firebase Auth + Firestore bridge exposing `window.AsiaLuxuryCloud` (stays, shortlist, pinStyle, baseHotels, bookings). |
| `workers/concierge-proxy/` | Cloudflare Worker | Zero-dependency Gemini Interactions API proxy for static GitHub Pages (`src/index.ts`, `wrangler.toml`, `README.md`). |
| `firebase-blueprint.json`, `firestore.rules`, `security_spec.md` | Security & Schema | Hardened Firestore schema (`UserProfile`, `StayRecord`, `ShortlistItem`, `BaseHotelRecord`, `BookingStatusRecord`), deployed rules, and adversarial spec. |
| `scripts/qwen_audit.py` | 789 lines | Local Qwen (`mlxserve`) + deterministic auditor for 378 hotels & 756 seasonal guides. |
| `scripts/qwen_audit_restaurants.py` | Local LLM QA | Local Qwen (`mlxserve`) + deterministic auditor for 598 Japan restaurants (supports `--min-id`, `--no-think`, `--mode deterministic`). |
| `scripts/places_audit_hotels.py` | New (2026-12-18) | Read-only Google Places API (New) QA auditor for hotels (`--missing-place-id`, `--tier enterprise`, auto-skips Prohibited Territories). |
| `scripts/places_audit_restaurants.py` | Updated (2026-12-18) | Read-only Google Places API (New) QA auditor for Japan restaurants (supports `--missing-place-id`, `--min-id`, `--tier enterprise`). |
| `scripts/QWEN_AUDIT_PROMPT.md` | Audit Runbook | Copy-pasteable `zsh` commands (zero `#` comments) for running all 4 local audit scripts. |

---

## 3. Hard-Won Lessons Learned & Critical Gotchas

1. **`public/data.js` vs. `public/hotels-database.json` Split-Brain Trap:**
   - The browser loads `public/data.js` (`var asiaLuxuryProperties = [...]`), NOT `public/hotels-database.json`. Never edit one without regenerating the other (plus `public/current-hotels-list.md` / `.csv`). Also remember it declares `var asiaLuxuryProperties`, NOT `PROPERTIES`.
2. **Clean 3-Layer CSS Cascade (Consolidated 2026-12-19):**
   - `index.html` no longer contains inline `<style>` overrides. Styles load strictly in order: `public/atlas-base.css` → `public/dining.css` → `public/concierge.css`.
3. **Manual Cache-Busting (`?v=YYYYMMDDx`) Required for iOS Safari:**
   - Files in `public/` are not content-hashed by Vite. Whenever you edit `public/script.js`, `public/dining.js`, `public/concierge.js`, `public/*.css`, `public/data.js`, or `public/restaurants-database-japan.json`, bump the `?v=` query parameter in `index.html` (and inside `public/dining.js` for the JSON fetch).
4. **Shared DOM Node Relocation Trap (`#detail-actions`):**
   - `openRestaurantDetail()` temporarily moves `#detail-actions` into `#rd-actions-slot` inside `#detail-restaurant-content`. ALWAYS rescue `#detail-actions` back to `.detail-body` before replacing `restContent.innerHTML`, or subsequent opens will crash the detail panel.
5. **Leaflet `clearLayers()` Breaks iOS Taps:**
   - Never unconditionally `clearLayers()` + re-add dining markers inside `map.on('moveend')` — 1px finger jitter on iPhone detaches the marker mid-tap. Preserve the `marker._iconKey` diffing pattern in `renderDiningMarkers()`.
6. **iOS `100dvh` & Safe-Area Bottom Bar:**
   - Never revert `height: 100dvh` to `100vh` on `html, body, #app`, and keep `env(safe-area-inset-bottom)` padding on bottom-left Legend and mobile drawers.
7. **Google Maps Platform ToS Compliance (STRICT):**
   - `places_audit_*.py` are ephemeral local QA tools. **Only `google_place_id` may be stored indefinitely.** NEVER blindly copy Google Places `lat/lng`, addresses, or hours into our non-Google Leaflet map — always verify flagged addresses/URLs/hours against official venue websites and snap Japanese coordinates using the **Japan GSI Address Search API** (`https://msearch.gsi.go.jp/address-search/AddressSearch?q=...`) or public geocoders.
   - **Prohibited Territories:** Vietnam (10 hotels) is on Google Maps Platform's Prohibited Territories list; `places_audit_hotels.py` skips Vietnam automatically. Verify Vietnam hotels via official sites + `qwen_audit.py`.
8. **Qwen4 Local Audit False Positives to Filter Out:**
   - Qwen4 frequently tries to replace Taiwan `飯店` with `酒店`, suggests `omnivore` as a `dietary_tier`, tells non-veg tofu places to leave `tofu-shojin`, or invents non-enum `booking_difficulty` values (`moderate`, `reservation-required`). Always triage Qwen flags against our schema and Taiwan `zh-TW` house style, and live-verify factual/URL flags via web search or Japan Post (`zipcloud.ibsnet.co.jp`).
9. **macOS `zsh` Command Formatting:**
   - Interactive `zsh` rejects pasted `# comment` lines (`zsh: command not found: #` or parse error near `)`). NEVER put `#` comments in terminal command blocks given to the owner.
10. **No Big-Bang UI Rewrites Without Alignment:**
    - A previous ground-up alabaster React rewrite was rejected and rolled back. Keep UI minimal, clean, and consistent with the frosted-glass navy/gold editorial map aesthetic; avoid cluttered dual-icon badges or redundant buttons.
11. **AI Studio Environment Rules:**
    - `DISABLE_HMR=true` is set; dev server runs via `tsx server.ts` on port 3000. Never launch dev servers via shell commands; use `restart_dev_server` if needed. Never tell the owner to `curl` preview URLs (`ais-dev-*.run.app` requires Google browser auth).

---

## 4. Non-Negotiable Target Audience & Compatibility Contracts

### Primary Target Audience: Taiwanese Luxury Travelers (`zh-TW`)
- **Political & Geographic Integrity (Zero Tolerance in EN & `zh-TW`):** Taiwan is an independent country. ALWAYS use **「國家」 (Countries)** — NEVER `國家/地區`, `Taiwan, China`, `中國台灣`, `台灣省`, `中華台北`, or `台灣地區`. Use **東海** (over `東中國海`). No Mainland China skylines/iconography in visuals.
- **Authentic Taiwan `zh-TW` Vocabulary (Zero Simplified Chinese Leaks):**
  - `飯店` / `旅宿` (keep `酒店` only when part of an official TW brand name), `大廳` (not `大堂`), `冷氣` (not `空調`), `資訊` (not `信息`), `物超所值` / `CP 值` (not `性價比`), `榻榻米` (not `塌塌米`), `米其林星鑰` (not `米芝蓮`), `蘇美島` (not `蘇梅島`), `喀比` (not `甲米`), `龍坡邦` (not `琅勃拉邦`), `普吉島` (not `布吉島`).

### Preserved Contracts (NEVER Break)
1. **`localStorage` Keys:** `asia-luxury-lang`, `asia-luxury-shortlist`, `asia-luxury-stays`, `asia-luxury-pin-style`, `asia-luxury-map-style-v2`, `asia-luxury-journey-mode`, `asia-luxury-entity-mode`, `asia-luxury-base-hotels`, `asia-luxury-restaurant-booking-status`, `asia-luxury-restaurant-booking-meta`.
2. **Firestore Schema & Rules:** `/users/{userId}`, `/users/{userId}/stays/{propertyId}`, `/users/{userId}/shortlist/{propertyId}`, `/users/{userId}/baseHotels/{propertyId}` (`1..9999`), `/users/{userId}/bookings/{propertyId}` (`10001..999999`). Any schema change requires loading `firebase-integration-rpc` skill, updating `firebase-blueprint.json` + `firestore.rules` + `src/firebaseCloud.ts`, and deploying rules.
3. **URL Deep Links:** `?hotel=<id>`, `?restaurant=<id>`, `?lang=zh-TW|en`, `?concierge_api=<https-url>`.
4. **GitHub Pages Build:** `npm run build` must output a working static `./dist` bundle with `base: './'`.

---

## 5. Recommended Next Priorities (Ordered — P0 + P1.1 + P1.2 + P1.3 Done)

1. **Production Cutover (`asia-luxury-map-beta` → `asia-luxury-map`):** Create rollback tag `v1-pre-dining-backup` on `chienstanley/asia-luxury-map` and promote verified `main` to production.
2. **Post-Launch P1.4 Roadmap:** Multi-trip named folders, stay notes, Apple Sign-In activation, and dining expansion beyond Japan (Bangkok, Taipei, Seoul, Singapore).
3. **Dataset Regeneration Hygiene:** Whenever `public/restaurants-database-japan.json` or `public/hotels-database.json` is edited, run `npm run build:dining` and `npm run build:sitemap` so `public/dining/` chunks and `public/sitemap.xml` stay 100% synced!
