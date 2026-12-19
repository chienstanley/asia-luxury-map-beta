#!/usr/bin/env node
/**
 * Asia Luxury Map — Local LLM (Qwen) Read-Only Data Audit Runner
 *
 * Flags potential issues across:
 *   1. public/data.js (376 properties: names, coords, websites, programs, EN/zh-TW highlights)
 *   2. public/seasonal/guides/{id}.json & guides-zh/{id}.json (12-month EN/zh-TW guides & events)
 *
 * NEVER modifies source data. Outputs structured flags to ./audit-output/audit-report.json
 * and resumable ./audit-output/flags.jsonl so you can bring the report back for batch fixes.
 *
 * Usage examples:
 *   node scripts/qwen-audit.mjs --mode deterministic
 *   node scripts/qwen-audit.mjs --mode properties --limit 10 --endpoint http://localhost:11434/v1 --model qwen3:32b
 *   node scripts/qwen-audit.mjs --mode guides --ids 1,2,3 --endpoint http://localhost:1234/v1 --model qwen
 *   node scripts/qwen-audit.mjs --mode all --endpoint http://localhost:11434/v1 --model qwen3:32b
 */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = process.cwd();
const DATA_JS_PATH = path.join(ROOT, 'public', 'data.js');
const GUIDES_EN_DIR = path.join(ROOT, 'public', 'seasonal', 'guides');
const GUIDES_ZH_DIR = path.join(ROOT, 'public', 'seasonal', 'guides-zh');
const OUT_DIR = path.join(ROOT, 'audit-output');
const FLAGS_JSONL = path.join(OUT_DIR, 'flags.jsonl');
const REPORT_JSON = path.join(OUT_DIR, 'audit-report.json');
const PROGRESS_JSON = path.join(OUT_DIR, 'progress.json');

// Approximate country bounding boxes [minLat, maxLat, minLng, maxLng]
const COUNTRY_BOUNDS = {
  Japan: [24.0, 45.6, 122.9, 146.0],
  Thailand: [5.5, 20.5, 97.3, 105.7],
  Indonesia: [-11.1, 6.1, 95.0, 141.1],
  Vietnam: [8.3, 23.5, 102.1, 109.6],
  Singapore: [1.15, 1.48, 103.6, 104.05],
  'South Korea': [33.0, 38.7, 124.5, 131.0],
  Taiwan: [21.8, 25.4, 119.3, 122.1],
  Malaysia: [0.8, 7.5, 99.5, 119.4],
  Philippines: [4.5, 21.2, 116.8, 126.7],
  Cambodia: [10.3, 14.7, 102.3, 107.7],
  Laos: [13.9, 22.6, 100.0, 107.7],
  Bhutan: [26.7, 28.4, 88.7, 92.2],
};

// Unmistakably Simplified-only Chinese glyphs (never valid in Traditional zh-TW)
const STRICT_SIMPLIFIED_REGEX = /[万与专业两严个丰临为举么义乐习乡书买乱亚产亲亿仅从仓仪们价众优会伟传伤伦体儿党兰关兴养写军农凤凭凯刘则刚创剂剑劝办务励劲劳势勋汇区医华协单卖卢卫厂厅历厉压厌厕参双变号叹听启员响团园围图圆圣场坏块坚坛墙层岁岛广庆应张当录总态怀战护报担拥择换据数无时术机权条来极构标树样桥检楼欢气汉汤湾湿滩灵点热营爱独环现电画疗盘礼离种积简红约级纪纯纸线组细织终经结给绝统继维绿编网罗联艺节苏荣药获蓝见观规视览觉计订认议记讲许论设访证评识词译试诗诚话该详语误说请读调谈谢贝负财责质购贵费资赏赞车转轮轻载达过运还这进远连选邮邻钟铁银错镜长门问闲间闻阁阅队阳阴际陆险随难页顶项顺须顾预领题颜风飞饭饮饰馆马验鱼鲜鸟鸡鹤盐齐龙]/;

function parseArgs(argv) {
  const args = {
    mode: 'all', // deterministic | properties | guides | all
    endpoint: process.env.LLM_ENDPOINT || 'http://localhost:11434/v1',
    model: process.env.LLM_MODEL || 'qwen3:32b',
    apiKey: process.env.LLM_API_KEY || 'local',
    batchSize: 5,
    monthsPerChunk: 4,
    limit: null,
    ids: null,
    skipUrls: false,
    reset: false,
    today: new Date().toISOString().slice(0, 10),
  };

  for (let i = 2; i < argv.length; i++) {
    const k = argv[i];
    const v = argv[i + 1];
    if (k === '--mode' && v) { args.mode = v; i++; }
    else if (k === '--endpoint' && v) { args.endpoint = v.replace(/\/$/, ''); i++; }
    else if (k === '--model' && v) { args.model = v; i++; }
    else if (k === '--api-key' && v) { args.apiKey = v; i++; }
    else if (k === '--batch-size' && v) { args.batchSize = Math.max(1, parseInt(v, 10)); i++; }
    else if (k === '--months-per-chunk' && v) { args.monthsPerChunk = Math.max(1, Math.min(12, parseInt(v, 10))); i++; }
    else if (k === '--limit' && v) { args.limit = parseInt(v, 10); i++; }
    else if (k === '--ids' && v) { args.ids = new Set(v.split(',').map(x => parseInt(x.trim(), 10)).filter(Boolean)); i++; }
    else if (k === '--today' && v) { args.today = v; i++; }
    else if (k === '--skip-urls') { args.skipUrls = true; }
    else if (k === '--reset') { args.reset = true; }
    else if (k === '--help' || k === '-h') {
      console.log(`
Usage: node scripts/qwen-audit.mjs [options]

Options:
  --mode <deterministic|properties|guides|all>  Audit phase to run (default: all)
  --endpoint <url>                              OpenAI-compatible base URL (default: http://localhost:11434/v1)
  --model <name>                                Model ID on your local server (default: qwen3:32b)
  --api-key <key>                               Optional API key (default: local)
  --batch-size <n>                              Properties per LLM call (default: 5)
  --months-per-chunk <n>                        Seasonal months per LLM call (default: 4)
  --limit <n>                                   Only audit the first N properties (great for testing!)
  --ids <1,2,3>                                 Only audit specific property IDs
  --skip-urls                                   Skip live HTTP URL checks in deterministic mode
  --today <YYYY-MM-DD>                          Reference date for outdated event checks
  --reset                                       Clear previous audit-output/ progress and start fresh
`);
      process.exit(0);
    }
  }
  return args;
}

function loadProperties() {
  const code = fs.readFileSync(DATA_JS_PATH, 'utf8');
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  if (!Array.isArray(sandbox.asiaLuxuryProperties)) {
    throw new Error('Could not load asiaLuxuryProperties from public/data.js');
  }
  return sandbox.asiaLuxuryProperties;
}

function ensureOutDir(reset) {
  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
  if (reset) {
    for (const f of [FLAGS_JSONL, REPORT_JSON, PROGRESS_JSON]) {
      if (fs.existsSync(f)) fs.unlinkSync(f);
    }
  }
}

function loadProgress() {
  if (!fs.existsSync(PROGRESS_JSON)) {
    return { deterministicDone: false, propertiesDone: [], guidesDone: [] };
  }
  return JSON.parse(fs.readFileSync(PROGRESS_JSON, 'utf8'));
}

function saveProgress(progress) {
  fs.writeFileSync(PROGRESS_JSON, JSON.stringify(progress, null, 2), 'utf8');
}

function appendFlags(flags) {
  if (!Array.isArray(flags) || flags.length === 0) return;
  const lines = flags.map(f => JSON.stringify(f)).join('\n') + '\n';
  fs.appendFileSync(FLAGS_JSONL, lines, 'utf8');
}

function compileReport(args) {
  const flags = [];
  if (fs.existsSync(FLAGS_JSONL)) {
    const raw = fs.readFileSync(FLAGS_JSONL, 'utf8').trim();
    if (raw) {
      for (const line of raw.split('\n')) {
        try { flags.push(JSON.parse(line)); } catch {}
      }
    }
  }

  // Deduplicate identical flags
  const seen = new Set();
  const deduped = [];
  for (const f of flags) {
    const key = `${f.propertyId}|${f.file}|${f.field}|${f.category}|${f.issue}`;
    if (!seen.has(key)) {
      seen.add(key);
      deduped.push(f);
    }
  }

  const bySeverity = { high: 0, medium: 0, low: 0 };
  const byCategory = {};
  for (const f of deduped) {
    const sev = f.severity || 'medium';
    bySeverity[sev] = (bySeverity[sev] || 0) + 1;
    const cat = f.category || 'other';
    byCategory[cat] = (byCategory[cat] || 0) + 1;
  }

  const report = {
    generatedAt: new Date().toISOString(),
    referenceDate: args.today,
    model: args.model,
    totalFlags: deduped.length,
    bySeverity,
    byCategory,
    flags: deduped,
  };
  fs.writeFileSync(REPORT_JSON, JSON.stringify(report, null, 2), 'utf8');
  return report;
}

async function checkUrl(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    let res = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; AsiaLuxuryMapAudit/1.0)' },
    });
    if (res.status === 405 || res.status === 403) {
      res = await fetch(url, {
        method: 'GET',
        redirect: 'follow',
        signal: controller.signal,
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; AsiaLuxuryMapAudit/1.0)' },
      });
    }
    return { ok: res.status >= 200 && res.status < 400, status: res.status, finalUrl: res.url };
  } catch (err) {
    return { ok: false, status: 0, error: err?.name === 'AbortError' ? 'timeout' : String(err?.message || err) };
  } finally {
    clearTimeout(timer);
  }
}

async function runDeterministicChecks(props, args) {
  console.log(`\n[1/3] Running deterministic checks on ${props.length} properties...`);
  const flags = [];
  const coordMap = new Map();

  for (const p of props) {
    // 1. Coordinate sanity
    if (typeof p.lat !== 'number' || typeof p.lng !== 'number' || Number.isNaN(p.lat) || Number.isNaN(p.lng)) {
      flags.push({
        source: 'deterministic',
        propertyId: p.id,
        hotelName: p.name,
        file: 'public/data.js',
        field: 'lat/lng',
        category: 'geo_or_contact',
        severity: 'high',
        needsWebVerification: true,
        currentValue: `${p.lat}, ${p.lng}`,
        issue: 'Missing or invalid numeric coordinates.',
        suggestedAction: 'Look up verified latitude/longitude for this property.',
      });
    } else {
      const bounds = COUNTRY_BOUNDS[p.country];
      if (bounds) {
        const [minLat, maxLat, minLng, maxLng] = bounds;
        if (p.lat < minLat || p.lat > maxLat || p.lng < minLng || p.lng > maxLng) {
          flags.push({
            source: 'deterministic',
            propertyId: p.id,
            hotelName: p.name,
            file: 'public/data.js',
            field: 'lat/lng',
            category: 'geo_or_contact',
            severity: 'high',
            needsWebVerification: true,
            currentValue: `${p.lat}, ${p.lng} (${p.country})`,
            issue: `Coordinates fall outside expected bounding box for ${p.country}.`,
            suggestedAction: 'Verify exact GPS coordinates on Google Maps.',
          });
        }
      }
      const coordKey = `${p.lat.toFixed(4)},${p.lng.toFixed(4)}`;
      if (coordMap.has(coordKey)) {
        const other = coordMap.get(coordKey);
        flags.push({
          source: 'deterministic',
          propertyId: p.id,
          hotelName: p.name,
          file: 'public/data.js',
          field: 'lat/lng',
          category: 'geo_or_contact',
          severity: 'medium',
          needsWebVerification: true,
          currentValue: coordKey,
          issue: `Nearly identical coordinates shared with property #${other.id} (${other.name}).`,
          suggestedAction: 'Verify whether both properties occupy the same building or if one coordinate is wrong.',
        });
      } else {
        coordMap.set(coordKey, p);
      }
    }

    // 2. Missing translations or Simplified Chinese leakage in data.js
    for (const zhField of ['nameZh', 'cityZh', 'highlightZh']) {
      if (!p[zhField] || !String(p[zhField]).trim()) {
        flags.push({
          source: 'deterministic',
          propertyId: p.id,
          hotelName: p.name,
          file: 'public/data.js',
          field: zhField,
          category: 'translation',
          severity: 'high',
          needsWebVerification: false,
          currentValue: p[zhField] || '',
          issue: `Missing Traditional Chinese field "${zhField}".`,
          suggestedAction: `Add natural zh-TW translation for ${zhField}.`,
        });
      } else {
        const match = String(p[zhField]).match(STRICT_SIMPLIFIED_REGEX);
        if (match) {
          flags.push({
            source: 'deterministic',
            propertyId: p.id,
            hotelName: p.name,
            file: 'public/data.js',
            field: zhField,
            category: 'translation',
            severity: 'medium',
            needsWebVerification: false,
            currentValue: p[zhField],
            issue: `Contains Simplified Chinese character "${match[0]}" in zh-TW field.`,
            suggestedAction: 'Convert to proper Traditional Chinese (zh-TW).',
          });
        }
      }
    }

    // 3. Seasonal guide EN/ZH structural parity + expired events
    const enPath = path.join(GUIDES_EN_DIR, `${p.id}.json`);
    const zhPath = path.join(GUIDES_ZH_DIR, `${p.id}.json`);
    if (!fs.existsSync(enPath)) {
      flags.push({
        source: 'deterministic',
        propertyId: p.id,
        hotelName: p.name,
        file: `public/seasonal/guides/${p.id}.json`,
        field: 'file',
        category: 'hotel_info',
        severity: 'high',
        needsWebVerification: false,
        currentValue: 'missing',
        issue: 'English seasonal guide JSON file is missing.',
        suggestedAction: 'Generate missing seasonal guide.',
      });
    }
    if (!fs.existsSync(zhPath)) {
      flags.push({
        source: 'deterministic',
        propertyId: p.id,
        hotelName: p.name,
        file: `public/seasonal/guides-zh/${p.id}.json`,
        field: 'file',
        category: 'translation',
        severity: 'high',
        needsWebVerification: false,
        currentValue: 'missing',
        issue: 'Traditional Chinese seasonal guide JSON file is missing.',
        suggestedAction: 'Generate missing zh-TW seasonal guide.',
      });
    }

    if (fs.existsSync(enPath) && fs.existsSync(zhPath)) {
      const en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
      const zh = JSON.parse(fs.readFileSync(zhPath, 'utf8'));

      for (const arrField of ['bestMonths', 'shoulderMonths', 'avoidMonths']) {
        if (JSON.stringify(en[arrField]) !== JSON.stringify(zh[arrField])) {
          flags.push({
            source: 'deterministic',
            propertyId: p.id,
            hotelName: p.name,
            file: `public/seasonal/guides-zh/${p.id}.json`,
            field: arrField,
            category: 'en_zh_mismatch',
            severity: 'medium',
            needsWebVerification: false,
            currentValue: `EN=${JSON.stringify(en[arrField])} vs ZH=${JSON.stringify(zh[arrField])}`,
            issue: `Month classification mismatch between EN and ZH for "${arrField}".`,
            suggestedAction: 'Align bestMonths/shoulderMonths/avoidMonths between EN and ZH.',
          });
        }
      }

      const zhRaw = JSON.stringify(zh);
      const simpMatch = zhRaw.match(STRICT_SIMPLIFIED_REGEX);
      if (simpMatch) {
        flags.push({
          source: 'deterministic',
          propertyId: p.id,
          hotelName: p.name,
          file: `public/seasonal/guides-zh/${p.id}.json`,
          field: 'multiple',
          category: 'translation',
          severity: 'medium',
          needsWebVerification: false,
          currentValue: simpMatch[0],
          issue: `Simplified Chinese character "${simpMatch[0]}" detected inside zh-TW seasonal guide.`,
          suggestedAction: 'Review and convert all Simplified glyphs to Traditional Chinese (zh-TW).',
        });
      }

      for (let m = 1; m <= 12; m++) {
        const key = String(m);
        const enM = en.months?.[key];
        const zhM = zh.months?.[key];
        if (!enM || !zhM) {
          flags.push({
            source: 'deterministic',
            propertyId: p.id,
            hotelName: p.name,
            file: `public/seasonal/guides/${p.id}.json`,
            field: `months.${key}`,
            category: 'en_zh_mismatch',
            severity: 'high',
            needsWebVerification: false,
            currentValue: `EN=${!!enM}, ZH=${!!zhM}`,
            issue: `Missing month ${key} data in EN or ZH seasonal guide.`,
            suggestedAction: 'Add missing month object.',
          });
          continue;
        }
        if (enM.visitRating !== zhM.visitRating || enM.crowdLevel !== zhM.crowdLevel || enM.propertyStatus !== zhM.propertyStatus) {
          flags.push({
            source: 'deterministic',
            propertyId: p.id,
            hotelName: p.name,
            file: `public/seasonal/guides-zh/${p.id}.json`,
            field: `months.${key}`,
            category: 'en_zh_mismatch',
            severity: 'medium',
            needsWebVerification: false,
            currentValue: `EN(${enM.visitRating}/${enM.crowdLevel}/${enM.propertyStatus}) vs ZH(${zhM.visitRating}/${zhM.crowdLevel}/${zhM.propertyStatus})`,
            issue: `Month ${key} rating/crowd/status differs between EN and ZH.`,
            suggestedAction: 'Synchronize metadata values between EN and ZH.',
          });
        }

        // Check expired oneTimeEvents
        const events = Array.isArray(enM.oneTimeEvents) ? enM.oneTimeEvents : [];
        events.forEach((ev, idx) => {
          if (ev.endDate && ev.endDate < args.today) {
            flags.push({
              source: 'deterministic',
              propertyId: p.id,
              hotelName: p.name,
              file: `public/seasonal/guides/${p.id}.json`,
              field: `months.${key}.oneTimeEvents[${idx}]`,
              category: 'outdated_or_event',
              severity: 'medium',
              needsWebVerification: true,
              currentValue: `${ev.title} (${ev.startDate} to ${ev.endDate})`,
              issue: `Event endDate (${ev.endDate}) is before reference date (${args.today}).`,
              suggestedAction: 'Update to upcoming year dates or remove if it was a one-off past event.',
            });
          }
        });
      }
    }
  }

  // 4. Live URL checks (batched with concurrency 8)
  if (!args.skipUrls) {
    console.log(`  Checking ${props.length} property website URLs (concurrency 8)...`);
    const CONCURRENCY = 8;
    let idx = 0;
    async function worker() {
      while (idx < props.length) {
        const p = props[idx++];
        if (!p.website) {
          flags.push({
            source: 'deterministic',
            propertyId: p.id,
            hotelName: p.name,
            file: 'public/data.js',
            field: 'website',
            category: 'geo_or_contact',
            severity: 'medium',
            needsWebVerification: true,
            currentValue: '',
            issue: 'Missing official website URL.',
            suggestedAction: 'Add verified official hotel website URL.',
          });
          continue;
        }
        const res = await checkUrl(p.website);
        if (!res.ok && res.status !== 403 && res.status !== 429) {
          // 403/429 are often bot-protection on valid hotel websites; flag 404/410/5xx/DNS/timeout
          flags.push({
            source: 'deterministic',
            propertyId: p.id,
            hotelName: p.name,
            file: 'public/data.js',
            field: 'website',
            category: 'geo_or_contact',
            severity: res.status === 404 || res.status === 410 ? 'high' : 'medium',
            needsWebVerification: true,
            currentValue: p.website,
            issue: res.status
              ? `Website returned HTTP ${res.status}.`
              : `Website request failed (${res.error}).`,
            suggestedAction: 'Open URL in browser to verify if dead, moved, or bot-blocked.',
          });
        }
      }
    }
    await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  }

  appendFlags(flags);
  console.log(`  Deterministic checks complete: ${flags.length} flags recorded.`);
}

const PROPERTY_SYSTEM_PROMPT = `You are a meticulous luxury hospitality data auditor for a bilingual (English + Taiwan Traditional Chinese zh-TW) Asia luxury hotel map.
Your job is STRICTLY READ-ONLY: flag issues for a human/dev to fix later. NEVER fabricate replacements if unsure.

Audit each hotel record for:
1. hotel_info: Official hotel name accuracy, rebrands/closures, wrong chain/program tags, openYear errors, privateOnsen contradictions, michelinKeys mismatch between numeric field and highlight text.
2. translation: EN vs zh-TW (Taiwan Traditional Chinese) accuracy, Mainland Chinese terminology that sounds unnatural in Taiwan (e.g. 酒店 used inconsistently if 飯店 is preferred, 信息/项目/体验 phrasing), awkward literal translations, missing details, or mistranslated proper nouns.
3. language_quality: Typos, grammatical issues, unnatural phrasing, formatting glitches in either English or Traditional Chinese.
4. outdated_or_event: Outdated phrasing ("opening in 2024", "newly opened in 2022" presented as future/current, superseded facts).
5. geo_or_contact: Suspicious city/region/country mismatches, obviously wrong lat/lng for the stated city, or malformed/mismatched website domain.

CRITICAL ANTI-HALLUCINATION RULES:
- Do NOT guess exact GPS coordinates or unverified URLs from memory. If coordinates, URL, award count, or closure status looks suspicious, flag it with "needsWebVerification": true.
- Only report genuine issues. Do NOT nitpick fine copy. If a record has no issues, output nothing for it.
- Return ONLY a valid JSON object matching this exact schema (no markdown fences, no commentary):
{
  "flags": [
    {
      "propertyId": 1,
      "hotelName": "Aman Tokyo",
      "file": "public/data.js",
      "field": "highlightZh",
      "category": "translation | language_quality | outdated_or_event | geo_or_contact | hotel_info | en_zh_mismatch",
      "severity": "high | medium | low",
      "needsWebVerification": false,
      "currentValue": "short snippet of current value",
      "issue": "clear, specific description of the problem",
      "suggestedAction": "specific fix or what to verify"
    }
  ]
}`;

const GUIDE_SYSTEM_PROMPT = `You are a meticulous bilingual (English + Taiwan Traditional Chinese zh-TW) travel editor and fact-checker auditing seasonal luxury hotel guides.
Your job is STRICTLY READ-ONLY: flag issues for a developer to fix later.

You will receive a property's basic info plus a subset of months from BOTH its English seasonal guide and its Traditional Chinese (zh-TW) seasonal guide.

Flag ONLY genuine issues in these categories:
1. translation: Unnatural zh-TW phrasing, Mainland idioms instead of Taiwan usage, mistranslated cultural terms/dishes/festivals, or broken Chinese grammar.
2. en_zh_mismatch: Facts, dates, restaurant names, floor numbers, closure dates, or activities that disagree between English and Traditional Chinese.
3. language_quality: English typos, repetitive/robotic phrasing, awkward syntax, or formatting errors.
4. outdated_or_event: Suspicious, likely-hallucinated, misdated, or outdated oneTimeEvents (e.g., wrong month for an annual festival, past exhibition dates, fabricated exhibition titles/dates). Mark unverified dated exhibitions with "needsWebVerification": true.
5. hotel_info: Factual errors about the hotel (wrong restaurant name, wrong neighborhood/landmark, impossible weather range for that city/month, wrong distance/geography).
6. geo_or_contact: Wrong nearby landmarks, wrong city/district references, or incorrect venue locations.

CRITICAL ANTI-HALLUCINATION RULES:
- If an exhibition or dated event might be hallucinated or needs date verification, flag it with "needsWebVerification": true rather than inventing new dates.
- Do NOT nitpick style when the copy is already natural and accurate. If everything looks solid, return {"flags": []}.
- Return ONLY valid JSON (no markdown fences, no commentary):
{
  "flags": [
    {
      "propertyId": 1,
      "hotelName": "Aman Tokyo",
      "file": "public/seasonal/guides/1.json or public/seasonal/guides-zh/1.json",
      "field": "annualOverview or months.1.oneTimeEvents[0] or months.1.insiderTip",
      "category": "translation | language_quality | outdated_or_event | geo_or_contact | hotel_info | en_zh_mismatch",
      "severity": "high | medium | low",
      "needsWebVerification": true,
      "currentValue": "short excerpt",
      "issue": "clear, specific problem",
      "suggestedAction": "specific fix or verification step"
    }
  ]
}`;

function extractJsonObject(text) {
  const cleaned = text.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
  try { return JSON.parse(cleaned); } catch {}
  const fenced = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced) {
    try { return JSON.parse(fenced[1].trim()); } catch {}
  }
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start !== -1 && end > start) {
    try { return JSON.parse(cleaned.slice(start, end + 1)); } catch {}
  }
  throw new Error(`Could not parse JSON from model output: ${cleaned.slice(0, 300)}`);
}

async function callLocalLLM(args, systemPrompt, userPayload) {
  const url = `${args.endpoint}/chat/completions`;
  const body = {
    model: args.model,
    temperature: 0.1,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPayload },
    ],
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${args.apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`LLM HTTP ${res.status}: ${errText.slice(0, 300)}`);
  }

  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content;
  if (!content) throw new Error('Empty response from local LLM');
  const parsed = extractJsonObject(content);
  return Array.isArray(parsed.flags) ? parsed.flags : [];
}

async function runPropertiesAudit(props, args, progress) {
  console.log(`\n[2/3] Auditing ${props.length} properties with ${args.model} (batch size ${args.batchSize})...`);
  const doneSet = new Set(progress.propertiesDone || []);
  const todo = props.filter(p => !doneSet.has(p.id));
  console.log(`  Remaining: ${todo.length} (${doneSet.size} already completed)`);

  for (let i = 0; i < todo.length; i += args.batchSize) {
    const batch = todo.slice(i, i + args.batchSize);
    const idsLabel = batch.map(b => b.id).join(',');
    process.stdout.write(`  Batch ${Math.floor(i / args.batchSize) + 1}/${Math.ceil(todo.length / args.batchSize)} (IDs ${idsLabel})... `);

    const userMsg = `Reference date: ${args.today}\nAudit these ${batch.length} properties from public/data.js:\n\n${JSON.stringify(batch, null, 2)}`;
    try {
      const flags = await callLocalLLM(args, PROPERTY_SYSTEM_PROMPT, userMsg);
      const tagged = flags.map(f => ({ source: args.model, ...f }));
      appendFlags(tagged);
      for (const b of batch) doneSet.add(b.id);
      progress.propertiesDone = [...doneSet];
      saveProgress(progress);
      console.log(`${tagged.length} flag(s)`);
    } catch (err) {
      console.log(`FAILED: ${err.message}`);
      console.log('  Progress saved. Fix the connection/model and re-run to resume.');
      process.exit(1);
    }
  }
}

async function runGuidesAudit(props, args, progress) {
  console.log(`\n[3/3] Auditing EN + zh-TW seasonal guides for ${props.length} properties (${args.monthsPerChunk} months/call)...`);
  const doneSet = new Set(progress.guidesDone || []);
  const todo = props.filter(p => !doneSet.has(p.id));
  console.log(`  Remaining: ${todo.length} (${doneSet.size} already completed)`);

  for (let i = 0; i < todo.length; i++) {
    const p = todo[i];
    const enPath = path.join(GUIDES_EN_DIR, `${p.id}.json`);
    const zhPath = path.join(GUIDES_ZH_DIR, `${p.id}.json`);
    if (!fs.existsSync(enPath) || !fs.existsSync(zhPath)) continue;

    const en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
    const zh = JSON.parse(fs.readFileSync(zhPath, 'utf8'));
    let propFlags = 0;

    for (let startM = 1; startM <= 12; startM += args.monthsPerChunk) {
      const endM = Math.min(12, startM + args.monthsPerChunk - 1);
      const enSlice = {
        hotelId: en.hotelId,
        hotelName: en.hotelName,
        city: en.city,
        country: en.country,
        ...(startM === 1 ? {
          bestMonths: en.bestMonths,
          shoulderMonths: en.shoulderMonths,
          avoidMonths: en.avoidMonths,
          annualOverview: en.annualOverview,
        } : {}),
        months: {},
      };
      const zhSlice = {
        hotelId: zh.hotelId,
        hotelName: zh.hotelName,
        city: zh.city,
        country: zh.country,
        ...(startM === 1 ? {
          bestMonths: zh.bestMonths,
          shoulderMonths: zh.shoulderMonths,
          avoidMonths: zh.avoidMonths,
          annualOverview: zh.annualOverview,
        } : {}),
        months: {},
      };

      for (let m = startM; m <= endM; m++) {
        enSlice.months[String(m)] = en.months?.[String(m)];
        zhSlice.months[String(m)] = zh.months?.[String(m)];
      }

      const userMsg = `Reference date: ${args.today}
Property context: ID=${p.id}, Name="${p.name}" (${p.nameZh}), City="${p.city}", Country="${p.country}", OpenYear=${p.openYear}, Website="${p.website}"
Auditing months ${startM}-${endM}.

=== ENGLISH GUIDE (public/seasonal/guides/${p.id}.json) ===
${JSON.stringify(enSlice, null, 2)}

=== TRADITIONAL CHINESE GUIDE (public/seasonal/guides-zh/${p.id}.json) ===
${JSON.stringify(zhSlice, null, 2)}`;

      try {
        const flags = await callLocalLLM(args, GUIDE_SYSTEM_PROMPT, userMsg);
        const tagged = flags.map(f => ({ source: args.model, propertyId: p.id, hotelName: p.name, ...f }));
        appendFlags(tagged);
        propFlags += tagged.length;
      } catch (err) {
        console.log(`\n  FAILED on property #${p.id} months ${startM}-${endM}: ${err.message}`);
        console.log('  Progress saved. Re-run to resume.');
        process.exit(1);
      }
    }

    doneSet.add(p.id);
    progress.guidesDone = [...doneSet];
    saveProgress(progress);
    console.log(`  [${i + 1}/${todo.length}] #${p.id} ${p.name}: ${propFlags} flag(s)`);
  }
}

async function main() {
  const args = parseArgs(process.argv);
  ensureOutDir(args.reset);
  const progress = loadProgress();

  let props = loadProperties();
  if (args.ids) props = props.filter(p => args.ids.has(p.id));
  if (args.limit) props = props.slice(0, args.limit);

  console.log(`Loaded ${props.length} properties. Mode=${args.mode}, ReferenceDate=${args.today}`);

  if (args.mode === 'deterministic' || args.mode === 'all') {
    await runDeterministicChecks(props, args);
    progress.deterministicDone = true;
    saveProgress(progress);
  }

  if (args.mode === 'properties' || args.mode === 'all') {
    await runPropertiesAudit(props, args, progress);
  }

  if (args.mode === 'guides' || args.mode === 'all') {
    await runGuidesAudit(props, args, progress);
  }

  const report = compileReport(args);
  console.log(`\nDone! Compiled ${report.totalFlags} unique flags -> ${REPORT_JSON}`);
  console.log('Summary by severity:', report.bySeverity);
  console.log('Summary by category:', report.byCategory);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
