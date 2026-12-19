# Asia Luxury Hotels & Resorts — Interactive Map
## Complete App Specification & Feature Reference

**Last updated:** December 7, 2026
**Live URL:** http://192.168.68.59:8380 (local) / Cloudflare tunnel for remote access
**Files:** 3 files, ~7,000 lines total

---

## 1. APP DESCRIPTION

A single-page interactive web application for discovering, filtering, and tracking luxury hotels and traditional ryokans across Asia. Built as a self-contained static site (no backend required) with a comprehensive dataset of 230 hand-curated properties across 12 countries.

**Target audience:** Luxury travelers, points/miles enthusiasts, and travel planners who want to compare properties by prestige programs (Michelin Keys, Amex FHR, Chase The Edit), hotel loyalty chains, property age, and private onsen availability.

---

## 2. FILE STRUCTURE

```
japan-luxury-map/
├── index.html          (~81KB, ~1,887 lines) — All HTML, CSS, and JavaScript
├── data.js             (~88KB, ~240 lines)   — Property dataset (JS array)
└── hotels-database.json (~119KB, ~4,921 lines) — Standalone JSON export of the same data
```

### Dependencies (CDN-loaded, no build step):
- **Leaflet.js 1.9.4** — Map rendering
- **Leaflet.markercluster 1.5.3** — Marker clustering for dense areas
- **Font Awesome 6.5.1** — Icons
- **OpenStreetMap tiles** — Map basemap (with CSS desaturation filter for minimalist look)

---

## 3. DATASET SCHEMA

Each property is an object with these fields:

```javascript
{
  id: Number,           // Sequential unique ID
  name: String,         // Property name
  city: String,         // City name
  region: String,       // Slug like "japan-tokyo", "korea-seoul", "thailand-bangkok"
  country: String,      // "Japan", "South Korea", "Singapore", etc.
  type: String,         // "hotel" | "ryokan" | "resort"
  lat: Number,          // Latitude (verified via Google Maps)
  lng: Number,          // Longitude (verified via Google Maps)
  chains: String[],     // ["world-of-hyatt", "marriott-bonvoy", "hilton-honors", "ihg-one-rewards", "independent"]
  programs: String[],   // ["michelin-key", "amex-fhr", "chase-edit", "other-luxury"]
  michelinKeys: Number, // 0, 1, 2, or 3
  openYear: Number,     // Year hotel opened (nullable)
  privateOnsen: Boolean,// Whether rooms have private onsen baths
  highlight: String,    // 1-2 sentence description
  website: String       // Official website URL
}
```

### Dataset Coverage (230 properties):

| Country | Count | Key Brands/Properties |
|---|---|---|
| Japan | 134 | Aman (Tokyo, Kyoto, Amanemu, Amanoya), Hoshinoya (10 properties), Fufu (9), Six Senses Kyoto, Gora Kadan, Asaba, Zaborin, Palace Hotel Tokyo, Park Hyatt (Tokyo, Kyoto, Niseko), Four Seasons (6), Ritz-Carlton (7), plus 62 Amex FHR properties, trip itinerary hotels |
| South Korea | 15 | Signiel Seoul (2 Keys), Four Seasons Seoul (2 Keys), Signiel Busan (2 Keys), The Shilla, Josun Palace, Park Hyatt Seoul |
| Singapore | 10 | Raffles Hotel (3 Keys), Capella, Marina Bay Sands, Mandarin Oriental, Fullerton, St. Regis |
| Thailand | 16 | Mandarin Oriental Bangkok (3 Keys), Capella Bangkok (3 Keys), The Siam (3 Keys), Amanpuri (3 Keys), Four Seasons Chiang Mai (3 Keys), Phulay Bay (3 Keys), Samujana Villas (3 Keys) |
| Indonesia | 18 | Bulgari Resort Bali (2 Keys), Four Seasons Sayan/Jimbaran (2 Keys), Capella Ubud (2 Keys), Amanjiwo (2 Keys), Hoshinoya Bali |
| Vietnam | 10 | Amanoi (2 Keys), Capella Hanoi (3 Keys), Sofitel Legend Metropole (2 Keys), Four Seasons Nam An Bang (2 Keys) |
| Malaysia | 6 | The Datai Langkawi (2 Keys), Ritz-Carlton KL, Mandarin Oriental KL, Four Seasons KL |
| Philippines | 9 | Raffles Makati (2 Keys), El Nido Resorts Lagen Island (2 Keys), Shangri-La Mactan, Peninsula Manila |
| Taiwan | 6 | Capella Taipei (2 Keys), Hoshinoya Guguan, Mandarin Oriental Taipei, Grand Hyatt Taipei |
| Cambodia | 4 | Amansara (2 Keys), Raffles Le Royal, Park Hyatt Siem Reap (2 Keys), Six Senses Krabey Island |
| Laos | 1 | Amantaka (3 Keys) |
| Bhutan | 1 | Six Senses Bhutan |

### Program Distribution:
- **Michelin Key:** 117 properties (16× 3-Key, 22× 2-Key, 79× 1-Key)
- **Amex FHR:** 141 properties (verified against official FHR lists per country)
- **Chase The Edit:** 50 properties
- **Other Luxury:** 18 properties

### Data Fields Coverage:
- **openYear:** 225/230 properties (98%)
- **privateOnsen:** 61/230 properties (26%)

---

## 4. COMPLETE FEATURE LIST

### 4.1 Map & Visual Design
- **Leaflet.js** with OpenStreetMap tiles, CSS `filter: saturate(0.15)` for minimalist look
- **Marker clustering** for dense areas (Tokyo, Kyoto, Bangkok) with custom cluster icons
- **Color-coded custom SVG pins:**
  - Gold (#C6A94E) + 🔑 icon: Michelin Key properties
  - Navy (#1B2A4A): Amex Fine Hotels + Resorts only
  - Emerald (#047857): The Edit by Chase Travel only
  - Purple (#7C3AED) + ⭐ icon: Multi-program overlap (2+ programs)
  - Slate (#64748B): Other luxury hotels
- **Age glow effect on pins:**
  - Green glow (≤2 years): Brand new
  - Amber glow (3-5 years): Recent
  - No glow (6+ years): Established
- **Green ring on stayed markers:** Hotels you've marked as "Been There" get a green circle ring
- **Floating legend** in bottom-left (collapsible on mobile)

### 4.2 Sidebar & Filtering Controls
- **Collapsible left sidebar** (380px desktop, 85vw mobile overlay)
- **Search bar** — searches across name, city, country, region, type, and highlight text
- **5 filter categories** (multi-select chips):
  1. **Country:** Japan, South Korea, Singapore, Thailand, Indonesia, Vietnam, Malaysia, Philippines, Taipei, Cambodia, Laos, Brunei
  2. **Region/City:** 30+ regions (Tokyo, Kyoto, Osaka, Hakone & Mt. Fuji, Hokkaido, Okinawa, Kyushu, Seoul, Busan, Jeju, Bangkok, Phuket, Chiang Mai, Bali, etc.)
  3. **Property Type:** Luxury Hotel, Traditional Ryokan, Resort
  4. **Prestige & Card Programs:** Michelin Key (with sub-filters for 3/2/1 Keys), Amex FHR, Chase The Edit, Other Luxury
  5. **Hotel Loyalty Chain:** World of Hyatt, Marriott Bonvoy, Hilton Honors, IHG One Rewards, Independent/Boutique
- **Auto-fly to region:** When any filter chip is clicked, the map automatically flies to fit all matching properties in view (uses `map.flyToBounds()`)
- **Live counter** showing how many properties match current filters
- **Reset Filters** button

### 4.3 Three Tabs
1. **Explore** — Filters + search (default)
2. **My Shortlist** — Saved/wishlist properties with CSV/JSON export
3. **My Stays** — Hotels you've visited with ratings, summary stats, and export

### 4.4 Property Detail Panel
- **Slide-over panel** (420px desktop, bottom sheet on mobile with swipe-to-close)
- **Hero section** with gradient background, property type badge (Hotel/Ryokan/Resort)
- **Program badges:** Michelin Keys count, Amex FHR, Chase The Edit, chain badges
- **Meta section:**
  - Open year with age indicator (green "New" ≤2yr, yellow "Recent" 3-5yr, blue "Established" 6-20yr, red "Historic" 21+yr)
  - Private Onsen badge (red) if applicable
- **Highlight text** with gold left border
- **Action buttons:**
  - "Save to Trip" heart button (toggles shortlist)
  - "Website" external link button
- **"Been There" section:**
  - Toggle button to mark as visited
  - 5-star interactive rating (click to set, hover preview)
  - Shows rating + date (YYYY-MM)

### 4.5 List View (Full-Screen Overlay)
- **Toggle button** next to sidebar toggle ("List" button on map)
- **Shows only properties visible in current map viewport** (uses `map.getBounds()`)
- **Auto-refreshes** when map is panned/zoomed (`map.on('moveend')`)
- **7 sort options:**
  - Name, Country, Michelin Keys, City, Newest, Oldest, My Rating
- **Each card shows:**
  - Color-coded pin dot
  - Property name, city, country, type
  - Program badges (Michelin, FHR, Edit, chain)
  - Age badge (color-coded: green/yellow/blue/red)
  - Private Onsen badge
  - "Stayed" badge with star rating (if visited)
  - Highlight text (2-line clamp)
  - Heart button for shortlist
- **Click card** → opens detail panel and closes list view

### 4.6 "Been There" & Rating System
- **State:** `state.stays = { [propertyId]: { rating: 1-5, date: 'YYYY-MM' } }`
- **Persisted** in localStorage as `asia-luxury-stays`
- **Visual indicators:**
  - Green ring on map marker
  - Green "Stayed" badge with stars in list view
  - "Been There ✓" green button in detail panel
- **My Stays tab shows:**
  - Summary stats (total stays, countries visited, average rating)
  - Hotels sorted by rating (highest first)
  - Star display + date for each stay
  - Remove button per hotel
  - Export CSV/JSON with all stay data + property details

### 4.7 Shortlist System
- **State:** `state.shortlist = [propertyId, ...]`
- **Persisted** in localStorage as `asia-luxury-shortlist`
- **Heart button** on detail panel and list cards
- **Shortlist tab** shows saved properties with color-coded pins
- **Export CSV/JSON** with full property details

### 4.8 Mobile Responsiveness
- **Sidebar:** Full-screen overlay (85vw), starts collapsed on mobile
- **Toggle button:** 48px touch target with safe-area-inset
- **Filter chips:** 44px min touch target, 13px font
- **Search input:** 16px font (prevents iOS zoom)
- **Detail panel:** Bottom sheet (85vh) with drag handle, swipe-to-close
- **Legend:** Collapsible (tap header to expand/collapse)
- **List view:** Full-screen overlay
- **Safe area padding:** Handles notch/home indicator on iPhone
- **Touch feedback:** Active state scale(0.96) on filter chips
- **Meta tags:** `apple-mobile-web-app-capable`, `theme-color`, viewport with `maximum-scale=5`

### 4.9 Toast Notifications
- Bottom-right toast for actions (save, remove, export, rating)
- Auto-dismiss after 2.5 seconds
- Gold check icon

---

## 5. TECHNICAL ARCHITECTURE

### State Management
```javascript
const state = {
  filters: { country: Set, region: Set, type: Set, program: Set, chain: Set },
  searchQuery: '',
  shortlist: [],           // from localStorage
  stays: {},               // from localStorage: { id: { rating, date } }
  markers: {},             // Leaflet marker objects by property ID
  currentProperty: null    // currently viewed property
};
```

### Key Functions
| Function | Purpose |
|---|---|
| `createMarkers()` | Creates all Leaflet markers with custom SVG icons |
| `createMarkerIcon(prop)` | Generates color-coded SVG pin with age glow |
| `getMarkerColor(prop)` | Determines pin color based on program overlap |
| `renderFilters()` | Builds filter chip UI from `filterConfig` |
| `matchesFilter(prop)` | Tests a property against all active filters + search |
| `applyFilters(flyToRegion)` | Updates map markers + optional auto-fly |
| `openDetail(id)` | Opens detail panel with property info |
| `closeDetail()` | Closes detail panel |
| `openListView()` / `closeListView()` | Toggles full-screen list overlay |
| `renderListOverlay()` | Renders list cards for properties in viewport |
| `renderShortlist()` | Renders shortlist tab |
| `renderStays()` | Renders My Stays tab with stats |
| `updateStaySection(id)` | Updates Been There + rating UI |
| `updateMapMarkers()` | Recreates markers with stay rings |
| `exportShortlist(format)` / `exportStays(format)` | CSV/JSON export |
| `showToast(msg)` | Shows notification toast |

### CSS Architecture
- CSS custom properties (`--gold`, `--navy`, `--emerald`, `--purple`, `--slate`)
- BEM-like naming (`.filter-chip`, `.list-card-badge`, `.detail-meta-item`)
- Single `@media (max-width: 768px)` breakpoint for mobile
- `@supports (padding: env(safe-area-inset-bottom))` for notch handling
- `@media (max-width: 380px)` for very small phones

### Data Flow
1. `data.js` loads → defines `asiaLuxuryProperties` array
2. `createMarkers()` → creates Leaflet markers for all properties
3. `renderFilters()` → builds filter UI from `filterConfig`
4. `applyFilters()` → shows/hides markers based on active filters
5. User clicks filter chip → `applyFilters(true)` → map flies to results
6. User clicks marker → popup with "View Details" → `openDetail(id)`
7. User clicks "Been There" → updates `state.stays` → saves to localStorage
8. User opens list view → `renderListOverlay()` → shows viewport-filtered cards

---

## 6. DATA SOURCES & VERIFICATION

### Michelin Keys
- Source: Michelin Guide 2026 (announced September 18, 2026)
- Japan: 145 hotels (7× 3-Key, 23× 2-Key, 115× 1-Key)
- South Korea: 9 hotels (3× 2-Key, 6× 1-Key)
- Singapore: 39 hotels (1× 3-Key, rest 1-Key)
- Thailand: 71 hotels (6× 3-Key, 22× 2-Key, 43× 1-Key)
- Indonesia: 47 hotels
- Vietnam: 21 hotels (2× 3-Key)
- Malaysia: 42 hotels
- Philippines: 9 hotels (2× 2-Key, 7× 1-Key)
- Cambodia: 25 hotels
- Laos: 10 hotels
- Verified via: guide.michelin.com, finehotelsguide.com, awardclaw.com

### Amex FHR
- Source: Official Amex FHR lists per country
- Japan: 62 FHR properties (verified via with-platinum.com)
- Other countries: Verified via creditcardcoups.com FHR map
- Total: 141 properties tagged (trimmed from over-tagged initial dataset)

### Chase The Edit
- Source: unspentcredits.com (34 Japan properties)
- Total: 50 properties across Asia

### Coordinates
- All coordinates verified via Google Maps search
- Key fixes: Bellustar Tokyo (moved to Shinjuku 35.6984, 139.7040), Waldorf Astoria Osaka (moved to Umekita 34.7030, 135.4915), Signiel Seoul (moved to Lotte World Tower 37.5112, 127.0980)

### Open Years
- Researched from brand websites, Wikipedia, and news articles
- 225/230 properties have open year (98% coverage)
- Notable: Nishimuraya Honkan (1300), Kamenoi Besso (1896), Mandarin Oriental Bangkok (1876), Raffles Singapore (1887)

### Private Onsen
- 61 properties marked (26%)
- Includes: All Hoshinoya properties, Fufu properties, most Japanese ryokans with private baths, Aman properties with onsen, trip itinerary hotels
- Verified against property websites and booking listings

---

## 7. KNOWN LIMITATIONS & FUTURE IMPROVEMENTS

### Current Limitations
1. **No backend** — All data is static, stored in localStorage. No sync across devices.
2. **Open year accuracy** — Some years are estimated from brand launch dates; renovation dates not tracked separately.
3. **Private onsen** — Based on research but not every property's room-level detail is verified.
4. **FHR/Chase Edit lists change** — Program memberships update quarterly; dataset is a snapshot.
5. **No offline support** — Requires internet for map tiles and CDN resources.

### Potential Future Features
1. **PWA manifest** for offline caching and "Add to Home Screen"
2. **Price comparison** integration (Kayak/Skyscanner API)
3. **Trip planner** — drag-and-drop itinerary builder
4. **User accounts** — cloud sync for shortlist/stays across devices
5. **Photo gallery** per property
6. **Availability checker** — real-time room availability
7. **Review aggregation** — pull from Google Reviews, TripAdvisor
8. **Route optimization** — suggest optimal travel order between stayed hotels
9. **Additional countries** — India, Sri Lanka, Maldives, Australia/NZ
10. **More brands** — Rosewood, Orient Express, Cheval Blanc, One&Only, Raffles (beyond current)

---

## 8. REBUILD INSTRUCTIONS

### Quick Rebuild (if you have the files)
1. Serve the `japan-luxury-map/` directory with any static file server
2. Open `http://localhost:PORT` in a browser
3. No build step, no dependencies to install — everything is CDN-loaded

### Full Rebuild from Scratch
1. Create `index.html` with:
   - Leaflet.js + MarkerCluster + Font Awesome CDN links
   - CSS with custom properties and responsive breakpoints
   - JavaScript with state management, filter logic, map setup, detail panel, list view, stays/rating system
2. Create `data.js` with:
   - `const asiaLuxuryProperties = [...]` array following the schema above
   - 230+ properties with verified coordinates, programs, chains, open years, private onsen flags
3. Create `hotels-database.json` as a standalone JSON export of the same data
4. Test on desktop (1024px+) and mobile (375px) viewports
5. Verify all filter combinations, auto-fly, list view viewport filtering, and localStorage persistence

### Key Implementation Notes
- The `filterConfig` array drives both the UI and the filter logic — add new filter options there
- `applyFilters(flyToRegion)` takes a boolean to control auto-fly behavior
- `renderListOverlay()` uses `map.getBounds()` to filter to visible properties only
- Stay data uses `state.stays` object keyed by property ID (not array) for O(1) lookup
- Marker icons are recreated on stay/unstay via `updateMapMarkers()` which calls `createMarkerIcon()` again
- The detail panel uses a slide-over on desktop and bottom sheet on mobile (CSS transform)
- Swipe-to-close on mobile detail panel is implemented via touch events on the hero section

---

## 9. DEPLOYMENT OPTIONS

### Local Network
```bash
cd japan-luxury-map && python3 -m http.server 8380 --bind 0.0.0.0
# Access at http://192.168.x.x:8380
```

### Public (Cloudflare Tunnel)
```bash
cloudflared tunnel --url http://localhost:8380
# Provides public URL like https://xxx-xxx-xxx.trycloudflare.com
```

### Static Hosting
- Upload all 3 files to any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages)
- No server-side code required
- Works as a PWA if manifest + service worker are added