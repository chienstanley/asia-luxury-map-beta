# Asia Luxury Map — Trip Concierge Cloudflare Worker

Zero-cold-start, free-tier-friendly proxy so static GitHub Pages (`https://chienstanley.github.io/asia-luxury-map-beta/`) can reach Gemini without exposing `GEMINI_API_KEY` in the browser.

## Deploy (3 commands)

Run these from the `workers/concierge-proxy` folder:

```bash
npx wrangler login
npx wrangler secret put GEMINI_API_KEY
npx wrangler deploy
```

Live deployed Worker URL:
`https://asia-luxury-concierge.luxury-travel.workers.dev`

## Wired into GitHub Pages

- Default endpoint in `public/concierge.js` (`GITHUB_PAGES_CONCIERGE_URL`):
  `https://asia-luxury-concierge.luxury-travel.workers.dev/api/concierge`
- Runtime override for testing staging Workers:
  `?concierge_api=https://<custom-worker>/api/concierge`

## Health & CORS Check

```zsh
curl -i -H "Origin: https://chienstanley.github.io" https://asia-luxury-concierge.luxury-travel.workers.dev/api/health
```

Expected response: `200 OK` with `Access-Control-Allow-Origin: https://chienstanley.github.io` and `{"ok":true,"conciergeReady":true,"runtime":"cloudflare-worker"}`.
