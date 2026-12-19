import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// ── Shared Gemini Client (Server-Side Only) ───────────────────
function createGeminiClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      timeout: 20000,
      headers: { 'User-Agent': 'aistudio-build' },
    },
  });
}

async function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

// ── Lightweight In-Memory Per-IP Rate Limiter ─────────────────
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_MAX_REQUESTS = 30;
const rateBuckets = new Map<string, number[]>();

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - RATE_WINDOW_MS;
  const existing = rateBuckets.get(ip) || [];
  const recent = existing.filter((ts) => ts > cutoff);

  if (recent.length >= RATE_MAX_REQUESTS) {
    const oldest = recent[0];
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_WINDOW_MS - now) / 1000));
    rateBuckets.set(ip, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  rateBuckets.set(ip, recent);

  // Periodic cleanup to keep memory bounded
  if (rateBuckets.size > 500) {
    for (const [key, list] of rateBuckets.entries()) {
      const pruned = list.filter((ts) => ts > cutoff);
      if (pruned.length === 0) rateBuckets.delete(key);
      else rateBuckets.set(key, pruned);
    }
  }

  return { allowed: true, retryAfterSec: 0 };
}

// ── Input Sanitizers ──────────────────────────────────────────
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
  // Hotel fields
  michelinKeys?: number;
  programs?: string[];
  chains?: string[];
  openYear?: number;
  privateOnsen?: boolean;
  // Restaurant fields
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
  // Shared editorial summary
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
      if (
        obj.openToday === 'open' ||
        obj.openToday === 'closed' ||
        obj.openToday === 'irregular' ||
        obj.openToday === 'unknown'
      ) {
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
    '1. ONLY recommend places that appear in GUIDE_CANDIDATES, using their exact numeric id and type. Never invent venues, addresses, or opening hours not present in the data (unless live web search tool results explicitly provide them).',
    '2. ZERO STRETCHING (TRUST FIRST): NEVER force an unrelated or mismatched venue into `picks` just to give an answer. For example, if the traveler asks for "egg sando" (tamago sandwich), do NOT recommend a Wagyu katsu sando steakhouse or an omurice restaurant as an egg sando shop. If GUIDE_CANDIDATES has NO genuine match for the exact dish or neighborhood asked, state that clearly and honestly in `answer`, and if offering closest alternatives from GUIDE_CANDIDATES (e.g., classic hotcakes, a nearby Tokyo steakhouse, or a matcha gelato shop in Asakusa), clearly label them as alternatives.',
    '3. ALWAYS SHOW CARDS FOR MENTIONED VENUES: Whenever you recommend, suggest, or mention ANY specific hotel or restaurant from GUIDE_CANDIDATES in `answer`—including closest alternatives—you MUST include every mentioned venue in `picks` so the traveler gets clickable cards to view details and navigate! Never allude to a venue anonymously (e.g. "a steakhouse in Nihonbashi" or "yakiniku in Asagaya") without naming it AND including it in `picks`. Only return `picks: []` if you do not mention or suggest ANY venue from GUIDE_CANDIDATES.',
    '4. CRITICAL FOLLOW-UP RULE: When TRAVELER_CONTEXT.isFollowUp is true OR the traveler asks a follow-up about previously discussed spot(s) (e.g. "View walking distance", "Check hours", "they", "it", "這家", "多遠"), answer EXCLUSIVELY about the venue(s) marked `previouslyRecommended: true` and return ONLY those same venue(s) in `picks`. NEVER add extra nearby restaurants or hotels unless the traveler explicitly asks for alternatives or more options.',
    '5. When asked if places are open right now or today, check each venue `openToday`, `closedDays`, `mealPeriods`, and `bookingStrategy` (e.g., ticket start time, weekday-only, lunch/dinner service) against TRAVELER_CONTEXT.jstDay and jstTime. Unless live web search verified today\'s exact hours, clearly state this is based on the guide\'s regular schedule and suggest tapping Navigate/Google Maps for live holiday or last-order status.',
    '6. When TRAVELER_CONTEXT.anchorType is "no-location" and the user asked for "near me", briefly mention they can tap "Near Me" (目前位置) or set "My Hotel" (下榻飯店) for walking distance, while still offering up to 3 genuine picks from GUIDE_CANDIDATES.',
    '7. When distance (distKm, walkMin, taxiMin) is provided, factor proximity into your picks and mention walking or taxi minutes naturally. If the traveler did NOT ask for "near me", do not limit yourself to one neighborhood—highlight the best genuine matches across the guide/city.',
    '8. STRICT WALK-IN ACCURACY: When the traveler asks for walk-in spots, ONLY include venues with `bookingDifficulty === "walk-in"` in `picks`—NEVER include `hard`, `easy-online`, `concierge`, or `regulars-only` spots in a walk-in recommendation! Also check `bookingStrategy`: if walk-in applies only to lunch (or uses a numbered ticket machine), say so explicitly.',
    '9. STRICT DIETARY & DASHI ACCURACY: In Japan, traditional tofu, soba, udon, and kaiseki restaurants often use bonito/fish dashi. When the traveler asks for vegan or vegetarian dining, ONLY recommend venues that have a verified `dietaryTier` ("vegan", "vegetarian", or "veg-on-request")—NEVER claim an unflagged restaurant is vegan or vegetarian! Clearly distinguish 100% vegan/plant-based ("vegan") vs vegetarian menu ("vegetarian") vs advance-request-only ("veg-on-request"), and always relay key details from `dietaryNote` (such as kombu dashi vs bonito dashi, egg/dairy notes, or advance booking notice). If a tofu venue has no `dietaryTier` (e.g. uses bonito dashi), explicitly warn about fish dashi.',
    '10. If asked for live wait times, current crowd/queue length, or real-time table availability (without live web search), state upfront in one short phrase that you do not have live wait times, then share the venue\'s actual queue/ticket tips from `bookingStrategy` and suggest tapping Navigate.',
    '11. Pick 0 to 4 genuinely matching venues (returning 0 picks with an honest explanation is better than recommending an unrelated venue, unless you explicitly suggest closest alternatives—in which case include those alternatives in `picks`).',
    '12. STRICT FOLLOW-UP RULE: `followUps` (2 to 3 short chips, under 36 chars each) MUST only ask things this guide CAN actually answer (e.g., walking distance to that spot, signature dishes, budget/price, nearby alternatives, coffee/dessert pairing, kid policy, or another area). NEVER repeat/rephrase the user\'s question and NEVER suggest live-status questions you cannot answer (like "How long is the current wait?", "Is there a line right now?", or "目前要排多久？").',
    '13. Never output internal field names, JSON keys, or numeric IDs inside the prose "answer" or "reason" text.',
  ].join('\n');
}

function parseConciergeJson(rawText: string): {
  answer?: unknown;
  picks?: unknown;
  followUps?: unknown;
} {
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

async function callGeminiConcierge(
  ai: GoogleGenAI,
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

  // Optional live Google Search grounding when explicitly enabled on a billing-enabled Gemini API key
  const wantLiveSearch =
    process.env.ENABLE_LIVE_WEB_SEARCH === 'true' &&
    payload.context.wantsLiveStatus === true;

  let lastError: unknown = null;
  let useFallbackModel = false;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const useSearchThisAttempt = wantLiveSearch && attempt === 0;
      const model = useFallbackModel ? 'gemini-helium' : 'gemini-3.5-flash-lite';
      const thinkingLevel = 'minimal';
      const interaction = await withTimeout(
        ai.interactions.create({
          model,
          input,
          system_instruction: systemInstruction,
          generation_config: {
            thinking_level: thinkingLevel,
          },
          ...(useSearchThisAttempt
            ? { tools: [{ type: 'google_search' as const }] }
            : {
                response_format: {
                  type: 'text',
                  mime_type: 'application/json',
                },
              }),
          store: false,
        }),
        19000,
        `Gemini (${model})`
      );

      const rawText = (interaction.output_text || '').trim();
      if (!rawText) {
        throw new Error('Empty response from Gemini model.');
      }

      const parsed = parseConciergeJson(rawText);

      // Extract verified web citation sources if Google Search ran
      const sources: Array<{ title: string; url: string }> = [];
      const seenUrls = new Set<string>();
      if (useSearchThisAttempt) {
        for (const step of interaction.steps ?? []) {
          if (step.type === 'model_output') {
            for (const block of step.content ?? []) {
              if (block.type === 'text') {
                for (const ann of block.annotations ?? []) {
                  if (ann.type === 'url_citation' && ann.url && /^https?:\/\//i.test(ann.url) && !seenUrls.has(ann.url)) {
                    seenUrls.add(ann.url);
                    sources.push({
                      title: clampStr(ann.title || ann.url, 60),
                      url: ann.url,
                    });
                  }
                }
              }
            }
          }
        }
      }

      // Validate picks strictly against candidate IDs so zero hallucinated IDs pass through
      const candidateMap = new Map<number, SanitizedCandidate>();
      for (const c of payload.candidates) {
        candidateMap.set(c.id, c);
      }

      const validPicks: Array<{
        id: number;
        type: 'hotel' | 'restaurant';
        highlightTag: string;
        reason: string;
      }> = [];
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
          if (!useSearchThisAttempt && liveUnanswerableRe.test(fu)) return false;
          // Drop circular follow-ups that repeat the user's question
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

      // Defense-in-depth: if the answer explicitly mentions a candidate venue by name
      // but the model omitted it from `picks`, auto-attach its card so the user can always dig deeper.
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
            // Strip parenthetical English from nameZh like "銀座 ... (Higashiya Ginza)"
            const zhCore = c.nameZh.replace(/\([^)]*\)/g, '').trim();
            if (zhCore.length >= 2 && answer.includes(zhCore)) {
              mentioned = true;
            }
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
        sources: sources.slice(0, 4),
        liveWebChecked: useSearchThisAttempt && sources.length > 0,
      };
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isOverloaded =
        msg.includes('503') ||
        msg.includes('UNAVAILABLE') ||
        /high demand|overloaded/i.test(msg);
      const isTransient =
        isOverloaded ||
        msg.includes('timed out') ||
        msg.includes('AbortError') ||
        msg.includes('ECONNRESET') ||
        msg.includes('fetch failed') ||
        (wantLiveSearch && attempt === 0);
      if (attempt === 0 && isTransient) {
        if (isOverloaded) useFallbackModel = true;
        await new Promise((r) => setTimeout(r, 400));
        continue;
      }
      break;
    }
  }

  throw lastError;
}

// ── Express App Setup ─────────────────────────────────────────
const DEFAULT_ALLOWED_ORIGINS = new Set<string>([
  'https://chienstanley.github.io',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
]);

function isAllowedOrigin(origin: string): boolean {
  if (!origin) return false;
  if (DEFAULT_ALLOWED_ORIGINS.has(origin)) return true;
  const extra = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return extra.includes(origin);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '140kb' }));

  app.use('/api', (req: Request, res: Response, next) => {
    const origin = typeof req.headers.origin === 'string' ? req.headers.origin : '';
    if (origin && isAllowedOrigin(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      res.setHeader('Access-Control-Max-Age', '86400');
    }
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    const hasKey = Boolean(createGeminiClient());
    res.json({ ok: true, conciergeReady: hasKey });
  });

  app.post('/api/concierge', async (req: Request, res: Response) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const rl = checkRateLimit(ip);
    if (!rl.allowed) {
      res.setHeader('Retry-After', String(rl.retryAfterSec));
      res.status(429).json({
        error: 'Too many requests. Please wait a moment before asking another question.',
        code: 'RATE_LIMITED',
      });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server. Please check Settings > Secrets.',
        code: 'MISSING_API_KEY',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};
    const question = clampStr(body.question, 500);
    if (!question) {
      res.status(400).json({ error: 'Please enter a trip question.', code: 'EMPTY_QUESTION' });
      return;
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
      const result = await callGeminiConcierge(ai, {
        question,
        lang,
        history,
        context,
        candidates,
      });
      res.json(result);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error('[Concierge API Error]', msg);

      if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
        res.status(429).json({
          error:
            lang === 'zh-TW'
              ? 'AI 查詢額度暫時已達上限，請稍候再試。'
              : 'AI quota reached for now. Please try again shortly.',
          code: 'QUOTA_EXCEEDED',
        });
        return;
      }
      if (
        msg.includes('503') ||
        msg.includes('UNAVAILABLE') ||
        /high demand|overloaded|timed out|AbortError/i.test(msg)
      ) {
        res.status(503).json({
          error:
            lang === 'zh-TW'
              ? 'AI 伺服器目前流量較高，回應較慢。您的網路正常，請稍候幾秒後再點擊重試。'
              : 'The AI server is experiencing high demand right now. Your connection is fine — please try again in a moment.',
          code: 'HIGH_DEMAND',
        });
        return;
      }
      if (msg.includes('API_KEY_INVALID') || msg.includes('PERMISSION_DENIED') || msg.includes('403')) {
        res.status(502).json({
          error: 'Unable to authenticate with Gemini API. Please check the API key in Settings > Secrets.',
          code: 'API_KEY_ERROR',
        });
        return;
      }
      res.status(500).json({
        error:
          lang === 'zh-TW'
            ? '旅途顧問暫時無法回應，請稍候再試一次。'
            : 'The trip concierge could not respond right now. Please try again.',
        code: 'UPSTREAM_ERROR',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Asia Luxury Map server running on http://0.0.0.0:${PORT} (${IS_PROD ? 'prod' : 'dev'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
