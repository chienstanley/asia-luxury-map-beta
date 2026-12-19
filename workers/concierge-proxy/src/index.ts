/**
 * Asia Luxury Map — Cloudflare Worker AI Concierge Proxy
 *
 * Zero-dependency, zero-cold-start proxy for static GitHub Pages (`chienstanley.github.io`).
 * Keeps `GEMINI_API_KEY` strictly in Cloudflare Worker Secrets (never exposed to browsers).
 *
 * Routes:
 *   GET  /api/health     -> { ok: true, conciergeReady: boolean, runtime: 'cloudflare-worker' }
 *   POST /api/concierge  -> Grounded Gemini Concierge JSON response
 *   POST /               -> Alias for /api/concierge
 */

export interface Env {
  GEMINI_API_KEY?: string;
  ALLOWED_ORIGINS?: string;
  ENABLE_LIVE_WEB_SEARCH?: string;
}

const DEFAULT_ALLOWED_ORIGINS = new Set<string>([
  'https://chienstanley.github.io',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
]);

const MAX_BODY_BYTES = 140 * 1024;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 30;
const rateBuckets = new Map<string, number[]>();

interface SanitizedCandidate {
  id: number;
  type: 'hotel' | 'restaurant';
  name: string;
  nameZh?: string;
  city: string;
  neighborhood?: string;
  country: string;
  distKm?: number;
  walkMin?: number;
  taxiMin?: number;
  michelinKeys?: number;
  programs?: string[];
  chains?: string[];
  openYear?: number;
  privateOnsen?: boolean;
  cuisine?: string;
  michelinAward?: string;
  tabelogScore?: number;
  tabelogAward?: string;
  bookingDifficulty?: string;
  mealPeriods?: string[];
  closedDays?: string[];
  openToday?: 'open' | 'closed' | 'irregular' | 'unknown';
  priceRange?: string;
  suitableFor?: string[];
  dietaryTier?: string;
  dietaryNote?: string;
  familyPolicy?: string;
  bookingStrategy?: string;
  practicalNotes?: string;
  summary: string;
  signature?: string;
  inShortlist?: boolean;
  previouslyRecommended?: boolean;
}

interface SanitizedHistoryTurn {
  role: 'user' | 'assistant';
  text: string;
  picks?: Array<{ id: number; name: string; type: 'hotel' | 'restaurant' }>;
}

function isAllowedOrigin(origin: string, env: Env): boolean {
  if (!origin) return false;
  if (DEFAULT_ALLOWED_ORIGINS.has(origin)) return true;
  const extra = (env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return extra.includes(origin);
}

function buildCorsHeaders(origin: string, env: Env): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  };
  if (origin && isAllowedOrigin(origin, env)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Vary'] = 'Origin';
    headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
    headers['Access-Control-Max-Age'] = '86400';
  }
  return headers;
}

function jsonResponse(body: unknown, status: number, origin: string, env: Env, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...buildCorsHeaders(origin, env),
      ...(extraHeaders || {}),
    },
  });
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - RATE_WINDOW_MS;
  const existing = rateBuckets.get(ip) || [];
  const recent = existing.filter((ts) => ts > cutoff);

  if (recent.length >= RATE_MAX_REQUESTS) {
    const retryAfterSec = Math.max(1, Math.ceil((recent[0] + RATE_WINDOW_MS - now) / 1000));
    rateBuckets.set(ip, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  rateBuckets.set(ip, recent);

  if (rateBuckets.size > 500) {
    for (const [k, list] of rateBuckets.entries()) {
      const pruned = list.filter((ts) => ts > cutoff);
      if (pruned.length === 0) rateBuckets.delete(k);
      else rateBuckets.set(k, pruned);
    }
  }
  return { allowed: true, retryAfterSec: 0 };
}

function clampStr(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function clampStrArr(val: unknown, maxItems: number, maxLen: number): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .slice(0, maxItems)
    .map((v) => clampStr(v, maxLen))
    .filter(Boolean);
}

function sanitizeCandidates(raw: unknown): SanitizedCandidate[] {
  if (!Array.isArray(raw)) return [];
  const out: SanitizedCandidate[] = [];
  const seen = new Set<number>();

  for (const item of raw.slice(0, 42)) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const id = typeof obj.id === 'number' && Number.isInteger(obj.id) ? obj.id : -1;
    if (id < 1 || id > 999999 || seen.has(id)) continue;
    const type = obj.type === 'hotel' || obj.type === 'restaurant' ? obj.type : null;
    if (!type) continue;

    seen.add(id);
    const clean: SanitizedCandidate = {
      id,
      type,
      name: clampStr(obj.name, 100),
      city: clampStr(obj.city, 60),
      country: clampStr(obj.country, 40),
      summary: clampStr(obj.summary, 240),
    };

    const nameZh = clampStr(obj.nameZh, 100);
    if (nameZh) clean.nameZh = nameZh;
    const neighborhood = clampStr(obj.neighborhood, 60);
    if (neighborhood) clean.neighborhood = neighborhood;

    if (typeof obj.distKm === 'number' && Number.isFinite(obj.distKm) && obj.distKm >= 0) {
      clean.distKm = Math.round(obj.distKm * 10) / 10;
    }
    if (typeof obj.walkMin === 'number' && Number.isFinite(obj.walkMin) && obj.walkMin >= 0) {
      clean.walkMin = Math.round(obj.walkMin);
    }
    if (typeof obj.taxiMin === 'number' && Number.isFinite(obj.taxiMin) && obj.taxiMin >= 0) {
      clean.taxiMin = Math.round(obj.taxiMin);
    }

    if (type === 'hotel') {
      if (typeof obj.michelinKeys === 'number' && obj.michelinKeys >= 0 && obj.michelinKeys <= 3) {
        clean.michelinKeys = obj.michelinKeys;
      }
      const programs = clampStrArr(obj.programs, 6, 30);
      if (programs.length) clean.programs = programs;
      const chains = clampStrArr(obj.chains, 6, 30);
      if (chains.length) clean.chains = chains;
      if (typeof obj.openYear === 'number' && Number.isInteger(obj.openYear) && obj.openYear >= 1800 && obj.openYear <= 2035) {
        clean.openYear = obj.openYear;
      }
      if (typeof obj.privateOnsen === 'boolean') clean.privateOnsen = obj.privateOnsen;
    } else {
      const cuisine = clampStr(obj.cuisine, 60);
      if (cuisine) clean.cuisine = cuisine;
      const mAward = clampStr(obj.michelinAward, 30);
      if (mAward) clean.michelinAward = mAward;
      if (typeof obj.tabelogScore === 'number' && Number.isFinite(obj.tabelogScore)) {
        clean.tabelogScore = Math.round(obj.tabelogScore * 100) / 100;
      }
      const tAward = clampStr(obj.tabelogAward, 30);
      if (tAward) clean.tabelogAward = tAward;
      const bDiff = clampStr(obj.bookingDifficulty, 30);
      if (bDiff) clean.bookingDifficulty = bDiff;
      const meals = clampStrArr(obj.mealPeriods, 4, 20);
      if (meals.length) clean.mealPeriods = meals;
      const closed = clampStrArr(obj.closedDays, 7, 16);
      if (closed.length) clean.closedDays = closed;
      if (obj.openToday === 'open' || obj.openToday === 'closed' || obj.openToday === 'irregular' || obj.openToday === 'unknown') {
        clean.openToday = obj.openToday;
      }
      const price = clampStr(obj.priceRange, 40);
      if (price) clean.priceRange = price;
      const suitable = clampStrArr(obj.suitableFor, 6, 40);
      if (suitable.length) clean.suitableFor = suitable;
      const dTier = clampStr(obj.dietaryTier, 24);
      if (dTier === 'vegan' || dTier === 'vegetarian' || dTier === 'veg-on-request') {
        clean.dietaryTier = dTier;
      }
      const dNote = clampStr(obj.dietaryNote, 240);
      if (dNote) clean.dietaryNote = dNote;
      const family = clampStr(obj.familyPolicy, 120);
      if (family) clean.familyPolicy = family;
      const bStrat = clampStr(obj.bookingStrategy, 180);
      if (bStrat) clean.bookingStrategy = bStrat;
      const pNotes = clampStr(obj.practicalNotes, 140);
      if (pNotes) clean.practicalNotes = pNotes;
      const sig = clampStr(obj.signature, 160);
      if (sig) clean.signature = sig;
    }

    if (obj.inShortlist === true) clean.inShortlist = true;
    if (obj.previouslyRecommended === true) clean.previouslyRecommended = true;
    out.push(clean);
  }
  return out;
}

function sanitizeHistory(raw: unknown): SanitizedHistoryTurn[] {
  if (!Array.isArray(raw)) return [];
  const out: SanitizedHistoryTurn[] = [];
  for (const turn of raw.slice(-6)) {
    if (!turn || typeof turn !== 'object') continue;
    const obj = turn as Record<string, unknown>;
    const role = obj.role === 'user' || obj.role === 'assistant' ? obj.role : null;
    const text = clampStr(obj.text, 420);
    if (!role || !text) continue;
    const cleanTurn: SanitizedHistoryTurn = { role, text };
    if (role === 'assistant' && Array.isArray(obj.picks)) {
      const picks: Array<{ id: number; name: string; type: 'hotel' | 'restaurant' }> = [];
      for (const p of obj.picks.slice(0, 5)) {
        if (!p || typeof p !== 'object') continue;
        const pObj = p as Record<string, unknown>;
        const id = typeof pObj.id === 'number' && Number.isInteger(pObj.id) ? pObj.id : -1;
        const type = pObj.type === 'hotel' || pObj.type === 'restaurant' ? pObj.type : null;
        const name = clampStr(pObj.name, 90);
        if (id > 0 && type && name) picks.push({ id, name, type });
      }
      if (picks.length > 0) cleanTurn.picks = picks;
    }
    out.push(cleanTurn);
  }
  return out;
}

function buildSystemInstruction(lang: 'en' | 'zh-TW'): string {
  const langRule =
    lang === 'zh-TW'
      ? 'Respond strictly in natural Taiwan Traditional Chinese (繁體中文，使用台灣常用說法，例如「飯店」「排隊」「免預約」「水療」「步行」).'
      : 'Respond strictly in clear, concise, editorial English.';

  return [
    'You are the personal travel concierge for Asia Luxury Map, an interactive guide to 378 curated luxury hotels/ryokans across Asia and 598 top restaurants, bakeries, cafes, tea salons, and sweets shops across Japan.',
    langRule,
    'The traveler is likely on their phone and on the road, so keep every answer crisp, practical, and easy to scan.',
    'STRICT OUTPUT FORMAT: Return ONLY a valid JSON object matching this exact structure (no markdown fences, no extra prose):',
    '{"answer":"2-4 crisp sentences for a phone screen","picks":[{"id":123,"type":"restaurant"|"hotel","highlightTag":"2-4 word label","reason":"1-2 concise sentences"}],"followUps":["short follow-up 1","short follow-up 2"]}',
    'STRICT GROUNDING & HONESTY RULES:',
    '1. ONLY recommend places that appear in GUIDE_CANDIDATES, using their exact numeric id and type. Never invent venues, addresses, or opening hours not present in the data.',
    '2. ZERO STRETCHING (TRUST FIRST): NEVER force an unrelated venue into `picks`. If GUIDE_CANDIDATES has NO genuine match for the exact dish or neighborhood asked, state that clearly and honestly in `answer` and label any closest alternatives as alternatives.',
    '3. ALWAYS SHOW CARDS FOR MENTIONED VENUES: Whenever you recommend, suggest, or mention ANY specific hotel or restaurant from GUIDE_CANDIDATES in `answer`, include every mentioned venue in `picks`.',
    '4. CRITICAL FOLLOW-UP RULE: When TRAVELER_CONTEXT.isFollowUp is true OR the traveler asks about previously discussed spot(s), answer EXCLUSIVELY about the venue(s) marked `previouslyRecommended: true` and return ONLY those same venue(s) in `picks`.',
    '5. When asked if places are open right now or today, check `openToday`, `closedDays`, `mealPeriods`, and `bookingStrategy` against TRAVELER_CONTEXT.jstDay and jstTime, and suggest tapping Navigate/Google Maps for live holiday or last-order status.',
    '6. When TRAVELER_CONTEXT.anchorType is "no-location" and the user asked for "near me", briefly mention they can tap "Near Me" or set "My Hotel" for walking distance, while still offering up to 3 genuine picks.',
    '7. When distance (distKm, walkMin, taxiMin) is provided, factor proximity into your picks and mention walking or taxi minutes naturally.',
    '8. STRICT WALK-IN ACCURACY: When the traveler asks for walk-in spots, ONLY include venues with `bookingDifficulty === "walk-in"` in `picks`.',
    '9. STRICT DIETARY & DASHI ACCURACY: When asked for vegan or vegetarian dining, ONLY recommend venues with a verified `dietaryTier` ("vegan", "vegetarian", or "veg-on-request") and relay key `dietaryNote` details.',
    '10. Pick 0 to 4 genuinely matching venues.',
    '11. `followUps` (2 to 3 short chips, under 36 chars each) MUST only ask things this guide CAN answer (no live queue/wait-time questions and no repeating the user question).',
    '12. Never output internal field names, JSON keys, or numeric IDs inside prose.',
  ].join('\n');
}

function parseConciergeJson(rawText: string): { answer?: unknown; picks?: unknown; followUps?: unknown } {
  let cleaned = rawText.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
  }
  try {
    return JSON.parse(cleaned);
  } catch {
    const first = cleaned.indexOf('{');
    const last = cleaned.lastIndexOf('}');
    if (first !== -1 && last > first) {
      return JSON.parse(cleaned.slice(first, last + 1));
    }
    throw new Error('Malformed JSON response from model.');
  }
}

function extractInteractionText(resp: Record<string, unknown>): string {
  if (typeof resp.output_text === 'string' && resp.output_text.trim()) {
    return resp.output_text.trim();
  }
  const parts: string[] = [];
  if (Array.isArray(resp.outputs)) {
    for (const item of resp.outputs) {
      if (item && typeof item === 'object') {
        const obj = item as Record<string, unknown>;
        if (obj.type === 'text' && typeof obj.text === 'string') {
          parts.push(obj.text);
        }
      }
    }
  }
  if (parts.length > 0) return parts.join('').trim();

  if (Array.isArray(resp.steps)) {
    for (let i = resp.steps.length - 1; i >= 0; i--) {
      const step = resp.steps[i] as Record<string, unknown> | undefined;
      if (!step) continue;
      if (step.type === 'user_input') break;
      if (step.type === 'model_output' && Array.isArray(step.content)) {
        for (const block of step.content) {
          if (block && typeof block === 'object') {
            const bObj = block as Record<string, unknown>;
            if (bObj.type === 'text' && typeof bObj.text === 'string') {
              parts.push(bObj.text);
            }
          }
        }
      }
    }
  }
  return parts.join('').trim();
}

function extractGenerateContentText(resp: Record<string, unknown>): string {
  const candidates = resp.candidates;
  if (!Array.isArray(candidates) || candidates.length === 0) return '';
  const first = candidates[0] as Record<string, unknown> | undefined;
  const content = first && typeof first.content === 'object' ? (first.content as Record<string, unknown>) : null;
  const parts = content && Array.isArray(content.parts) ? content.parts : [];
  const texts: string[] = [];
  for (const part of parts) {
    if (part && typeof part === 'object') {
      const pObj = part as Record<string, unknown>;
      if (typeof pObj.text === 'string' && !pObj.thought) {
        texts.push(pObj.text);
      }
    }
  }
  return texts.join('').trim();
}

interface ModelAttemptConfig {
  mode: 'interactions' | 'generateContent';
  model: string;
  thinkingLevel?: 'minimal' | 'low';
}

const MODEL_CASCADE: ModelAttemptConfig[] = [
  { mode: 'interactions', model: 'gemini-helium', thinkingLevel: 'minimal' },
  { mode: 'interactions', model: 'gemini-3.5-flash-lite', thinkingLevel: 'minimal' },
  { mode: 'generateContent', model: 'gemini-2.5-flash' },
  { mode: 'generateContent', model: 'gemini-2.5-flash-lite' },
];

class UpstreamGeminiError extends Error {
  status: number;
  reason: string;
  constructor(status: number, reason: string, message: string) {
    super(message);
    this.name = 'UpstreamGeminiError';
    this.status = status;
    this.reason = reason;
  }
}

function classifyUpstreamFailure(status: number, bodyText: string): { reason: string; fatalAuth: boolean } {
  const lower = bodyText.toLowerCase();
  if (lower.includes('api_key_invalid') || lower.includes('api key not valid') || status === 401) {
    return { reason: 'API_KEY_INVALID', fatalAuth: true };
  }
  if (status === 403 || lower.includes('permission_denied') || lower.includes('referer') || lower.includes('blocked')) {
    return { reason: 'API_KEY_RESTRICTED', fatalAuth: true };
  }
  if (status === 429 || lower.includes('resource_exhausted') || lower.includes('quota')) {
    return { reason: 'QUOTA_EXCEEDED', fatalAuth: false };
  }
  if (status === 503 || lower.includes('service_unavailable') || lower.includes('high demand') || lower.includes('overloaded')) {
    return { reason: 'HIGH_DEMAND', fatalAuth: false };
  }
  if (status === 404 || lower.includes('not_found') || lower.includes('no longer available') || lower.includes('not found')) {
    return { reason: 'MODEL_NOT_FOUND', fatalAuth: false };
  }
  if (status === 400 || lower.includes('invalid_argument')) {
    return { reason: 'INVALID_REQUEST', fatalAuth: false };
  }
  return { reason: `HTTP_${status || 500}`, fatalAuth: false };
}

async function callSingleGeminiAttempt(
  apiKey: string,
  cfg: ModelAttemptConfig,
  systemInstruction: string,
  input: string
): Promise<string> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 16000);
  let resp: Response;
  try {
    if (cfg.mode === 'interactions') {
      resp = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          model: cfg.model,
          input,
          system_instruction: systemInstruction,
          generation_config: { thinking_level: cfg.thinkingLevel || 'minimal' },
          response_format: { type: 'text', mime_type: 'application/json' },
          store: false,
        }),
        signal: ctrl.signal,
      });
    } else {
      resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(cfg.model)}:generateContent`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey,
          },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents: [{ role: 'user', parts: [{ text: input }] }],
            generationConfig: {
              responseMimeType: 'application/json',
              temperature: 0.4,
            },
          }),
          signal: ctrl.signal,
        }
      );
    }
  } finally {
    clearTimeout(timer);
  }

  if (!resp.ok) {
    const errBody = await resp.text().catch(() => '');
    const classified = classifyUpstreamFailure(resp.status, errBody);
    throw new UpstreamGeminiError(
      resp.status,
      classified.reason,
      `${cfg.model} HTTP ${resp.status} (${classified.reason}): ${errBody.slice(0, 220)}`
    );
  }

  const rawJson = (await resp.json()) as Record<string, unknown>;
  const rawText =
    cfg.mode === 'interactions' ? extractInteractionText(rawJson) : extractGenerateContentText(rawJson);
  if (!rawText) {
    throw new UpstreamGeminiError(502, 'EMPTY_RESPONSE', `${cfg.model} returned empty text.`);
  }
  return rawText;
}

async function callGeminiInteractions(
  apiKey: string,
  payload: {
    question: string;
    lang: 'en' | 'zh-TW';
    history: SanitizedHistoryTurn[];
    context: Record<string, string | number | boolean | undefined>;
    candidates: SanitizedCandidate[];
  }
) {
  const promptParts: string[] = [];
  promptParts.push('TRAVELER_CONTEXT:');
  promptParts.push(JSON.stringify(payload.context));

  if (payload.history.length > 0) {
    promptParts.push('\nRECENT_CONVERSATION:');
    for (const h of payload.history) {
      if (h.role === 'assistant' && h.picks && h.picks.length > 0) {
        const pickSummary = h.picks.map((p) => `${p.name} (id:${p.id})`).join(', ');
        promptParts.push(`Concierge: ${h.text} [Recommended: ${pickSummary}]`);
      } else {
        promptParts.push(`${h.role === 'user' ? 'Traveler' : 'Concierge'}: ${h.text}`);
      }
    }
  }

  promptParts.push('\nGUIDE_CANDIDATES (strictly choose picks from this list only):');
  promptParts.push(JSON.stringify(payload.candidates));
  promptParts.push('\nTRAVELER_QUESTION:');
  promptParts.push(payload.question);

  const systemInstruction = buildSystemInstruction(payload.lang);
  const input = promptParts.join('\n');

  let lastError: unknown = null;

  for (let i = 0; i < MODEL_CASCADE.length; i++) {
    const cfg = MODEL_CASCADE[i];
    try {
      const rawText = await callSingleGeminiAttempt(apiKey, cfg, systemInstruction, input);
      const parsed = parseConciergeJson(rawText);

      // Strictly validate picks against GUIDE_CANDIDATES
      const candidateMap = new Map<number, SanitizedCandidate>();
      for (const c of payload.candidates) candidateMap.set(c.id, c);

      const validPicks: Array<{ id: number; type: 'hotel' | 'restaurant'; highlightTag: string; reason: string }> = [];
      const seenPickIds = new Set<number>();

      if (Array.isArray(parsed.picks)) {
        for (const p of parsed.picks.slice(0, 5)) {
          if (!p || typeof p !== 'object') continue;
          const pObj = p as Record<string, unknown>;
          const id = typeof pObj.id === 'number' ? Math.trunc(pObj.id) : -1;
          const matched = candidateMap.get(id);
          if (!matched || seenPickIds.has(id)) continue;
          seenPickIds.add(id);
          validPicks.push({
            id: matched.id,
            type: matched.type,
            highlightTag: clampStr(pObj.highlightTag, 48),
            reason: clampStr(pObj.reason, 280),
          });
        }
      }

      const rawFollowUps = clampStrArr(parsed.followUps, 5, 60);
      const qWords = new Set(
        (payload.question.toLowerCase().match(/[a-z]{3,}|[\u4e00-\u9fff]{2}/g) || []).filter(
          (w) => !['the', 'and', 'for', 'are', 'how', 'what', 'check', 'can', 'you'].includes(w)
        )
      );
      const liveUnanswerableRe =
        /current wait|wait time|how long.*wait|is there a line|line right now|queue.*now|busy right now|crowd.*now|walk-?ins?\s+available\s+(right\s+)?now|tables?\s+(left|available|open)\s*(right\s*now|tonight)?|排多久|要等嗎|等很久|現在.*排隊|人多嗎|目前.*候位|還有位子嗎/i;

      const followUps = rawFollowUps
        .filter((fu) => {
          if (liveUnanswerableRe.test(fu)) return false;
          const fWords = fu.toLowerCase().match(/[a-z]{3,}|[\u4e00-\u9fff]{2}/g) || [];
          if (fWords.length > 0 && qWords.size > 0) {
            let overlap = 0;
            for (const w of fWords) {
              if (qWords.has(w)) overlap++;
            }
            if (overlap / fWords.length >= 0.65) return false;
          }
          return true;
        })
        .slice(0, 3);

      const answer = clampStr(parsed.answer, 1200);

      // Defense-in-depth: attach cards for any candidate explicitly named in prose
      if (answer && validPicks.length < 4) {
        const answerLower = answer.toLowerCase();
        const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        for (const c of payload.candidates) {
          if (validPicks.length >= 4) break;
          if (seenPickIds.has(c.id)) continue;

          let mentioned = false;
          const enName = (c.name || '').trim();
          if (enName.length >= 4) {
            const cleanEn = enName.replace(/\s*\([^)]*\)\s*/g, '').trim();
            if (cleanEn.length >= 4) {
              const re = new RegExp(`(?:^|[^a-z0-9])${escapeRe(cleanEn.toLowerCase())}(?:$|[^a-z0-9])`, 'i');
              if (re.test(answerLower)) mentioned = true;
            }
          }
          if (!mentioned && c.nameZh) {
            const zhCore = c.nameZh.replace(/\([^)]*\)/g, '').trim();
            if (zhCore.length >= 2 && answer.includes(zhCore)) mentioned = true;
          }

          if (mentioned) {
            seenPickIds.add(c.id);
            const firstSentence = (c.summary || '').split(/(?<=[.。!！?？])\s+/)[0] || c.summary || '';
            const fallbackTag =
              c.type === 'restaurant'
                ? clampStr(c.cuisine || c.neighborhood || (payload.lang === 'zh-TW' ? '精選推薦' : 'Guide Pick'), 42)
                : clampStr(
                    c.michelinKeys
                      ? `${c.michelinKeys} Michelin Key${c.michelinKeys > 1 ? 's' : ''}`
                      : c.city || (payload.lang === 'zh-TW' ? '精選飯店' : 'Guide Pick'),
                    42
                  );
            validPicks.push({
              id: c.id,
              type: c.type,
              highlightTag: fallbackTag,
              reason: clampStr(firstSentence, 240),
            });
          }
        }
      }

      return {
        answer:
          answer ||
          (payload.lang === 'zh-TW'
            ? '以下是根據導覽資料為您挑選的推薦：'
            : 'Here are the closest matches from your guide:'),
        picks: validPicks,
        followUps,
        sources: [],
        liveWebChecked: false,
      };
    } catch (err) {
      lastError = err;
      // Stop immediately only if the API key itself is invalid or blocked
      if (err instanceof UpstreamGeminiError && (err.reason === 'API_KEY_INVALID' || err.reason === 'API_KEY_RESTRICTED')) {
        break;
      }
      if (i < MODEL_CASCADE.length - 1) {
        continue;
      }
    }
  }

  throw lastError;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';

    if (request.method === 'OPTIONS') {
      if (origin && !isAllowedOrigin(origin, env)) {
        return new Response(null, { status: 403 });
      }
      return new Response(null, { status: 204, headers: buildCorsHeaders(origin, env) });
    }

    if (origin && !isAllowedOrigin(origin, env)) {
      return jsonResponse({ error: 'Origin not allowed.', code: 'FORBIDDEN_ORIGIN' }, 403, '', env);
    }

    const apiKey = (env.GEMINI_API_KEY || '').trim();

    if (request.method === 'GET' && (url.pathname === '/api/health' || url.pathname === '/health')) {
      return jsonResponse({ ok: true, conciergeReady: Boolean(apiKey), runtime: 'cloudflare-worker' }, 200, origin, env);
    }

    if (request.method !== 'POST' || (url.pathname !== '/api/concierge' && url.pathname !== '/')) {
      return jsonResponse({ error: 'Not found.', code: 'NOT_FOUND' }, 404, origin, env);
    }

    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const rl = checkRateLimit(ip);
    if (!rl.allowed) {
      return jsonResponse(
        { error: 'Too many requests. Please wait a moment before asking another question.', code: 'RATE_LIMITED' },
        429,
        origin,
        env,
        { 'Retry-After': String(rl.retryAfterSec) }
      );
    }

    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      return jsonResponse({ error: 'Gemini API key is not configured on the Worker.', code: 'MISSING_API_KEY' }, 503, origin, env);
    }

    const contentLength = Number(request.headers.get('Content-Length') || 0);
    if (contentLength > MAX_BODY_BYTES) {
      return jsonResponse({ error: 'Request payload too large.', code: 'PAYLOAD_TOO_LARGE' }, 413, origin, env);
    }

    let body: Record<string, unknown>;
    try {
      const text = await request.text();
      if (text.length > MAX_BODY_BYTES) {
        return jsonResponse({ error: 'Request payload too large.', code: 'PAYLOAD_TOO_LARGE' }, 413, origin, env);
      }
      const parsed = JSON.parse(text);
      body = parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
    } catch {
      return jsonResponse({ error: 'Invalid JSON request body.', code: 'INVALID_JSON' }, 400, origin, env);
    }

    const question = clampStr(body.question, 500);
    if (!question) {
      return jsonResponse({ error: 'Please enter a trip question.', code: 'EMPTY_QUESTION' }, 400, origin, env);
    }

    const lang: 'en' | 'zh-TW' = body.lang === 'zh-TW' ? 'zh-TW' : 'en';
    const history = sanitizeHistory(body.history);
    const candidates = sanitizeCandidates(body.candidates);
    const rawCtx = body.context && typeof body.context === 'object' ? (body.context as Record<string, unknown>) : {};
    const context = {
      anchorType: clampStr(rawCtx.anchorType, 24) || 'anywhere',
      anchorLabel: clampStr(rawCtx.anchorLabel, 80) || 'All Guide',
      jstDay: clampStr(rawCtx.jstDay, 16),
      jstTime: clampStr(rawCtx.jstTime, 16),
      mealPeriod: clampStr(rawCtx.mealPeriod, 20),
      totalHotels: typeof rawCtx.totalHotels === 'number' ? Math.trunc(rawCtx.totalHotels) : 378,
      totalRestaurants: typeof rawCtx.totalRestaurants === 'number' ? Math.trunc(rawCtx.totalRestaurants) : 598,
      candidateCount: candidates.length,
      isFollowUp: rawCtx.isFollowUp === true,
      wantsLiveStatus: rawCtx.wantsLiveStatus === true,
    };

    try {
      const result = await callGeminiInteractions(apiKey, { question, lang, history, context, candidates });
      return jsonResponse(result, 200, origin, env);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      const upstreamStatus = err instanceof UpstreamGeminiError ? err.status : 0;
      const upstreamReason = err instanceof UpstreamGeminiError ? err.reason : 'UNKNOWN';

      if (upstreamReason === 'API_KEY_INVALID') {
        return jsonResponse(
          {
            error:
              lang === 'zh-TW'
                ? 'Cloudflare Worker 上的 GEMINI_API_KEY 無效，請重新設定有效的金鑰。'
                : 'The GEMINI_API_KEY secret on the Cloudflare Worker is invalid.',
            code: 'INVALID_API_KEY',
            upstreamStatus,
            upstreamReason,
          },
          502,
          origin,
          env
        );
      }
      if (upstreamReason === 'API_KEY_RESTRICTED') {
        return jsonResponse(
          {
            error:
              lang === 'zh-TW'
                ? 'GEMINI_API_KEY 受到權限或網域限制，請解除 HTTP Referrer 限制後再試。'
                : 'GEMINI_API_KEY is blocked by key restrictions (remove HTTP referrer restriction or enable Generative Language API).',
            code: 'API_KEY_RESTRICTED',
            upstreamStatus,
            upstreamReason,
          },
          502,
          origin,
          env
        );
      }
      if (upstreamReason === 'QUOTA_EXCEEDED' || msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
        return jsonResponse(
          {
            error: lang === 'zh-TW' ? 'AI 查詢額度暫時已達上限，請稍候再試。' : 'AI quota reached for now. Please try again shortly.',
            code: 'QUOTA_EXCEEDED',
            upstreamStatus,
            upstreamReason,
          },
          429,
          origin,
          env
        );
      }
      if (upstreamReason === 'HIGH_DEMAND' || msg.includes('503') || msg.includes('UNAVAILABLE') || /high demand|overloaded|AbortError/i.test(msg)) {
        return jsonResponse(
          {
            error:
              lang === 'zh-TW'
                ? 'AI 伺服器目前流量較高，回應較慢。請稍候幾秒後再試。'
                : 'The AI server is experiencing high demand right now. Please try again in a moment.',
            code: 'HIGH_DEMAND',
            upstreamStatus,
            upstreamReason,
          },
          503,
          origin,
          env
        );
      }
      return jsonResponse(
        {
          error: lang === 'zh-TW' ? '旅途顧問暫時無法回應，請稍候再試一次。' : 'The trip concierge could not respond right now. Please try again.',
          code: 'UPSTREAM_ERROR',
          upstreamStatus,
          upstreamReason,
        },
        500,
        origin,
        env
      );
    }
  },
};
