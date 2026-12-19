# Asia Luxury Map — Local Qwen4 (`mlxserve`) & Google Places Audit Runbook

All audit scripts are **strictly read-only** — they never modify `public/data.js`, `public/hotels-database.json`, or `public/restaurants-database-japan.json`. Progress is resumable by default (`progress.json`); pass `--reset` to start fresh.

> **macOS `zsh` Note:** Commands below intentionally contain **no `#` comment lines** so every block can be pasted directly into `zsh`.

---

## 1. Local Qwen4 (`mlxserve`) Editorial & URL Audits

Default endpoint is `http://127.0.0.1:11234/v1` (`mlxserve`) with automatic model detection. Always pass `--no-think` for fast structured JSON output.

**Hotels (378 properties, including Vietnam) — deterministic + Qwen4:**
```bash
python3 scripts/qwen_audit.py --mode properties --no-think --reset
```

**Hotels seasonal guides (756 bilingual JSON files):**
```bash
python3 scripts/qwen_audit.py --mode guides --no-think
```

**Japan Dining (all 598 venues, or pass `--min-id` for a new batch):**
```bash
python3 scripts/qwen_audit_restaurants.py --min-id 10573 --no-think --reset
```

**Fast deterministic-only check (URLs, schema, coordinates, Simplified Chinese leaks, zero LLM calls):**
```bash
python3 scripts/qwen_audit_restaurants.py --mode deterministic --reset
```

---

## 2. Google Places API (New) Real-World Audits

Requires `GOOGLE_MAPS_API_KEY` (or `GOOGLE_PLACES_API_KEY`) in environment or `.env.local`. Includes `X-Goog-Maps-Solution-ID: gmp_mcp_codeassist_v1_aistudio`, minimal `X-Goog-FieldMask`, and immediate halt (no retries) on HTTP `400/403/429`.

**Dry-run preview (0 API calls) — Hotels missing `google_place_id`:**
```bash
python3 scripts/places_audit_hotels.py --missing-place-id --tier enterprise --dry-run
```

**Live run — All eligible hotels missing `google_place_id` (368 of 378; 10 Vietnam hotels auto-skipped per GMP Prohibited Territories ToS):**
```bash
python3 scripts/places_audit_hotels.py --missing-place-id --tier enterprise --reset
```

**Live run — Remaining restaurants missing `google_place_id` (`#10466`, `#10549`):**
```bash
python3 scripts/places_audit_restaurants.py --missing-place-id --tier enterprise --reset
```

---

## 3. Compliance & Triage Rules When Merging Audit Outputs

1. **Google Maps Platform ToS:** Only `google_place_id` (from `discovered-place-ids.json`) may be stored indefinitely in the dataset. Never copy Google Places `lat/lng`, addresses, or hours blindly into the non-Google Leaflet map — verify flagged discrepancies against official websites and snap Japanese parcel coordinates via Japan GSI (`https://msearch.gsi.go.jp/address-search/AddressSearch?q=...`) and Japan Post Zipcloud (`https://zipcloud.ibsnet.co.jp/api/search?zipcode=...`).
2. **Filter Qwen4 False Positives:** Keep Taiwan `zh-TW` house style (`飯店` instead of `酒店`, `物超所值` instead of `性價比`), never add `dietary_tier: "omnivore"`, never invent non-enum `booking_difficulty` values, and keep non-veg tofu houses in `tofu-shojin` (cuisine is separate from the dietary filter).
3. **Sync Both Hotel Files:** After applying hotel fixes or `google_place_id`s, update BOTH `public/data.js` and `public/hotels-database.json` (plus bump `?v=` cache-busters in `index.html`).
