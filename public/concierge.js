/* ============================================================================
 * Asia Luxury Map — AI Trip Concierge (Mobile-First + Smart Pre-Filtering)
 *
 * Works seamlessly with:
 *   - Built-in Express route `/api/concierge` (AI Studio / Cloud Run)
 *   - Optional Cloudflare Worker override via `window.CONCIERGE_API_URL`
 * ============================================================================ */
(function () {
  'use strict';

  var MAX_CANDIDATES = 18;
  var MAX_HISTORY_TURNS = 6;

  // ── 1. BILINGUAL UI COPY ─────────────────────────────────────
  var COPY = {
    en: {
      fabLabel: 'Ask Guide',
      fabTitle: 'Ask Trip Concierge',
      title: 'Trip Concierge',
      subtitle: 'Grounded in 378 Hotels & 598 Japan Dining Spots',
      newChat: 'New Chat',
      close: 'Close',
      anchorGps: 'Near Me',
      anchorHotel: 'My Hotel',
      anchorAll: 'All Guide',
      anchorHotelUnset: 'Set My Hotel',
      gpsLocating: 'Locating...',
      gpsDenied: 'Location permission denied. Using All Guide instead.',
      noHotelToast: 'Select a hotel and tap "Set as My Hotel" first, or use Near Me.',
      welcomeTitle: 'Where should we go next?',
      welcomeDesc: 'Ask anything about hotels, ryokans, walk-in eats, coffee, spas, or special-occasion dining in this guide.',
      starters: [
        'Best walk-in restaurants open right now near me',
        'Top restaurants for an anniversary celebration',
        'Which hotel has the best spa or private onsen?',
        'Best walk-in coffee, tea, or dessert nearby'
      ],
      inputPlaceholder: 'Ask about walk-ins, spas, anniversary spots...',
      sendLabel: 'Send',
      thinking: 'Checking the guide...',
      thinkingSlow: 'AI server is busy, still working...',
      mapBtn: 'Map',
      detailsBtn: 'Details',
      mapsBtn: 'Navigate',
      walkUnit: 'min walk',
      taxiUnit: 'min taxi',
      openToday: 'Likely open today',
      closedToday: 'Closed today',
      irregularHours: 'Irregular hours',
      walkIn: 'Walk-in',
      easyOnline: 'Easy online',
      concierge: 'Concierge',
      hardBook: 'Hard to book',
      regularsOnly: 'Regulars only',
      hoursDisclaimer: 'Tip: Tap Navigate to double-check live holiday or last-order hours.',
      errTimeout: 'The AI server is taking longer than usual due to high demand. Your connection looks fine — please tap Retry.',
      errOffline: 'You appear to be offline. Please check your internet connection and try again.',
      errNetwork: 'Could not reach the Trip Concierge server right now. Please tap Retry in a moment.',
      errGeneric: 'Something went wrong. Please try again in a moment.',
      retryBtn: 'Try Again',
      retryAiBtn: 'Retry AI',
      localModeBadge: 'Offline Guide Match',
      localModeOffline: 'You’re offline — here are the closest matches straight from your on-device guide:',
      localModeUnreachable: 'Live AI is unavailable right now — here are the top matches from your local guide:',
      localModeBusy: 'Live AI timed out under high demand — here are the top matches from your local guide:',
      jstSuffix: 'JST'
    },
    'zh-TW': {
      fabLabel: '問導覽',
      fabTitle: '開啟旅途隨身顧問',
      title: '旅途隨身顧問',
      subtitle: '根據 378 間頂級飯店與 598 間日本名店資料即時推薦',
      newChat: '新對話',
      close: '關閉',
      anchorGps: '目前位置',
      anchorHotel: '下榻飯店',
      anchorAll: '全導覽',
      anchorHotelUnset: '設定下榻飯店',
      gpsLocating: '定位中...',
      gpsDenied: '無法取得定位權限，已切換為全導覽搜尋。',
      noHotelToast: '請先點選任一飯店並設為「我的飯店」，或改用「目前位置」。',
      welcomeTitle: '這趟旅程想去哪裡？',
      welcomeDesc: '直接詢問附近的免預約美食、適合紀念日的星級餐廳、最棒的水療溫泉飯店或精品咖啡。',
      starters: [
        '附近現在有開的免預約美食推薦？',
        '推薦適合紀念日慶祝的頂級餐廳',
        '哪間飯店的水療或私人溫泉最棒？',
        '附近免預約的精品咖啡或甜點店'
      ],
      inputPlaceholder: '詢問免預約美食、溫泉飯店、紀念日餐廳...',
      sendLabel: '送出',
      thinking: '正在檢索導覽資料...',
      thinkingSlow: 'AI 伺服器目前較忙碌，仍在為您整理中...',
      mapBtn: '看地圖',
      detailsBtn: '詳情',
      mapsBtn: '導航',
      walkUnit: '分鐘步行',
      taxiUnit: '分鐘計程車',
      openToday: '今日應有營業',
      closedToday: '今日公休',
      irregularHours: '不定休',
      walkIn: '免預約排隊',
      easyOnline: '線上易訂',
      concierge: '需禮賓代訂',
      hardBook: '一位難求',
      regularsOnly: '熟客介紹制',
      hoursDisclaimer: '提醒：點擊「導航」可即時確認當日營業時間與最後點餐。',
      errTimeout: 'AI 伺服器目前流量較高、回應逾時。您的網路正常，請點擊下方重試。',
      errOffline: '目前似乎沒有網路連線，請確認網路後再試一次。',
      errNetwork: '暫時無法連線至旅途顧問伺服器，請稍候點擊重試。',
      errGeneric: '發生了一點問題，請稍後再試。',
      retryBtn: '重試一次',
      retryAiBtn: '改用 AI 重試',
      localModeBadge: '本機導覽即時推薦',
      localModeOffline: '目前為離線狀態，已直接從本機導覽資料庫為您篩選最符合的地點：',
      localModeUnreachable: '目前無法連線至雲端 AI 顧問，已先從本機導覽資料庫為您整理最符合的推薦：',
      localModeBusy: 'AI 伺服器目前流量較高，已先從本機導覽資料庫為您整理最符合的推薦：',
      jstSuffix: '日本時間'
    }
  };

  function getLang() {
    return typeof LANG !== 'undefined' && LANG === 'zh-TW' ? 'zh-TW' : 'en';
  }

  function ct() {
    return COPY[getLang()] || COPY.en;
  }

  function esc(str) {
    if (typeof escapeHtml === 'function') return escapeHtml(String(str == null ? '' : str));
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ── 2. CONCIERGE STATE ───────────────────────────────────────
  var state = {
    open: false,
    loading: false,
    loadingSlow: false,
    anchorMode: 'auto', // 'auto' | 'gps' | 'hotel' | 'all'
    locatingGps: false,
    messages: [], // { role: 'user'|'assistant', text, picks?, followUps?, error?, retryQuestion?, timeNote? }
    endpointOverride: ''
  };

  // Production Cloudflare Worker proxy for static GitHub Pages (`chienstanley.github.io`).
  // Can still be overridden at runtime via ?concierge_api=https://... or window.CONCIERGE_API_URL.
  var GITHUB_PAGES_CONCIERGE_URL = 'https://asia-luxury-concierge.luxury-travel.workers.dev/api/concierge';

  function sanitizeEndpointUrl(raw) {
    var trimmed = String(raw || '').trim();
    if (!trimmed) return '';
    if (trimmed.charAt(0) === '/' && trimmed.charAt(1) !== '/') {
      return trimmed;
    }
    try {
      var parsed = new URL(trimmed);
      if (parsed.protocol === 'https:') return parsed.toString();
      if (parsed.protocol === 'http:' && (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')) {
        return parsed.toString();
      }
    } catch (e) {
      return '';
    }
    return '';
  }

  function readQueryEndpointOverride() {
    try {
      if (typeof window === 'undefined' || !window.location || !window.location.search) return '';
      var params = new URLSearchParams(window.location.search);
      return sanitizeEndpointUrl(params.get('concierge_api') || '');
    } catch (e) {
      return '';
    }
  }

  function getEndpoint() {
    var override = sanitizeEndpointUrl(state.endpointOverride) ||
      sanitizeEndpointUrl(typeof window.CONCIERGE_API_URL === 'string' ? window.CONCIERGE_API_URL : '');
    if (override) return override;
    var host = (window.location && window.location.hostname) ? window.location.hostname.toLowerCase() : '';
    if (host === 'chienstanley.github.io' || host.endsWith('.github.io')) {
      return sanitizeEndpointUrl(GITHUB_PAGES_CONCIERGE_URL) || '/api/concierge';
    }
    return '/api/concierge';
  }

  function isCrossOriginEndpoint(url) {
    if (!url || url.charAt(0) === '/') return false;
    try {
      return new URL(url, window.location.href).origin !== window.location.origin;
    } catch (e) {
      return false;
    }
  }

  // ── 3. TIME & LOCATION CONTEXT ───────────────────────────────
  function getJapanTimeContext() {
    var now = new Date();
    var dayStr = 'Mon';
    var hourNum = 12;
    var timeStr = '12:00';
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Tokyo',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).formatToParts(now);
      var mapP = {};
      parts.forEach(function (p) { mapP[p.type] = p.value; });
      dayStr = mapP.weekday || 'Mon';
      var hh = parseInt(mapP.hour || '12', 10);
      if (hh === 24) hh = 0;
      hourNum = isNaN(hh) ? 12 : hh;
      timeStr = String(hourNum).padStart(2, '0') + ':' + (mapP.minute || '00');
    } catch (e) {
      var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      dayStr = days[now.getDay()];
      hourNum = now.getHours();
      timeStr = String(hourNum).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    }

    var mealPeriod = 'afternoon';
    if (hourNum >= 6 && hourNum < 11) mealPeriod = 'breakfast';
    else if (hourNum >= 11 && hourNum < 15) mealPeriod = 'lunch';
    else if (hourNum >= 15 && hourNum < 17) mealPeriod = 'afternoon';
    else if (hourNum >= 17 && hourNum < 23) mealPeriod = 'dinner';
    else mealPeriod = 'late';

    return {
      jstDay: dayStr,
      jstHour: hourNum,
      jstTime: timeStr,
      mealPeriod: mealPeriod
    };
  }

  function getDiningState() {
    return window.AsiaLuxuryDining && window.AsiaLuxuryDining.state ? window.AsiaLuxuryDining.state : null;
  }

  function getAllHotels() {
    if (typeof asiaLuxuryProperties !== 'undefined' && Array.isArray(asiaLuxuryProperties)) {
      return asiaLuxuryProperties;
    }
    var ds = getDiningState();
    if (ds && ds.hotelsById) {
      return Object.keys(ds.hotelsById).map(function (k) { return ds.hotelsById[k]; });
    }
    return [];
  }

  function getActiveBaseHotel() {
    var ds = getDiningState();
    if (!ds) return null;
    var bid = ds.activeBaseHotelId || (Array.isArray(ds.baseHotelIds) ? ds.baseHotelIds[0] : null);
    if (!bid) return null;
    return ds.hotelsById ? ds.hotelsById[bid] || null : null;
  }

  function getResolvedAnchor(wantsNearHint) {
    var ds = getDiningState();
    var lang = getLang();
    var baseHotel = getActiveBaseHotel();
    var gps = ds && ds.userGps && typeof ds.userGps.lat === 'number' ? ds.userGps : null;

    var mode = state.anchorMode;
    if (mode === 'auto') {
      if (gps) mode = 'gps';
      else if (baseHotel) mode = 'hotel';
      else mode = 'all';
    }

    if (mode === 'gps' && gps) {
      return {
        type: 'gps',
        lat: gps.lat,
        lng: gps.lng,
        label: lang === 'zh-TW' ? '目前位置' : 'My Location'
      };
    }

    if (mode === 'hotel' && baseHotel && typeof baseHotel.lat === 'number') {
      var hName = lang === 'zh-TW' && baseHotel.nameZh ? baseHotel.nameZh : baseHotel.name;
      return {
        type: 'hotel',
        lat: baseHotel.lat,
        lng: baseHotel.lng,
        label: hName,
        hotelId: baseHotel.id
      };
    }

    // If user explicitly asked "near me / nearby" while in 'all' mode:
    // only use map center if zoomed into a real city/neighborhood (>= 10); otherwise report no-location clearly.
    if (wantsNearHint) {
      if (typeof map !== 'undefined' && map && typeof map.getCenter === 'function' && typeof map.getZoom === 'function' && map.getZoom() >= 10) {
        var c = map.getCenter();
        if (c && typeof c.lat === 'number') {
          return {
            type: 'map-center',
            lat: c.lat,
            lng: c.lng,
            label: lang === 'zh-TW' ? '目前地圖區域' : 'Current Map Area'
          };
        }
      }
      return {
        type: 'no-location',
        lat: null,
        lng: null,
        label: lang === 'zh-TW' ? '尚未定位' : 'Location not set'
      };
    }

    return {
      type: 'anywhere',
      lat: null,
      lng: null,
      label: lang === 'zh-TW' ? '全導覽' : 'All Guide'
    };
  }

  function calcDistanceKm(lat1, lng1, lat2, lng2) {
    if (window.AsiaLuxuryDining && typeof window.AsiaLuxuryDining.haversineKm === 'function') {
      return window.AsiaLuxuryDining.haversineKm(lat1, lng1, lat2, lng2);
    }
    var R = 6371;
    var toRad = Math.PI / 180;
    var dLat = (lat2 - lat1) * toRad;
    var dLng = (lng2 - lng1) * toRad;
    var a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * toRad) * Math.cos(lat2 * toRad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function evaluateOpenToday(r, jstDay) {
    var closed = Array.isArray(r.closed_days) ? r.closed_days : [];
    if (closed.indexOf(jstDay) !== -1) return 'closed';
    if (closed.indexOf('Irregular') !== -1) return 'irregular';
    if (closed.length > 0) return 'open';
    return 'unknown';
  }

  // ── 4. SMART CLIENT-SIDE PRE-FILTERING ENGINE ────────────────
  var LOCATION_PATTERNS = [
    { key: 'tokyo', re: /tokyo|東京|東京都/i },
    { key: 'ginza', re: /ginza|銀座/i },
    { key: 'roppongi', re: /roppongi|nishiazabu|azabu|六本木|西麻布|麻布/i },
    { key: 'shibuya', re: /shibuya|澀谷|涉谷/i },
    { key: 'shinjuku', re: /shinjuku|新宿/i },
    { key: 'aoyama', re: /aoyama|omotesando|harajuku|青山|表參道|原宿/i },
    { key: 'ebisu', re: /ebisu|daikanyama|nakameguro|惠比壽|代官山|中目黑/i },
    { key: 'marunouchi', re: /marunouchi|otemachi|nihonbashi|丸之內|大手町|日本橋/i },
    { key: 'asakusa', re: /asakusa|ueno|淺草|上野/i },
    { key: 'kyoto', re: /kyoto|gion|arashiyama|京都|祇園|嵐山/i },
    { key: 'osaka', re: /osaka|namba|umeda|shinsaibashi|大阪|難波|梅田|心齋橋/i },
    { key: 'fukuoka', re: /fukuoka|hakata|tenjin|福岡|博多|天神/i },
    { key: 'hokkaido', re: /hokkaido|sapporo|niseko|otaru|北海道|札幌|二世古|小樽/i },
    { key: 'hakone', re: /hakone|箱根/i },
    { key: 'karuizawa', re: /karuizawa|輕井澤/i },
    { key: 'kanazawa', re: /kanazawa|金澤/i },
    { key: 'okinawa', re: /okinawa|naha|沖繩|那霸/i },
    { key: 'nara', re: /nara|奈良/i },
    { key: 'kobe', re: /kobe|神戶/i },
    { key: 'nagoya', re: /nagoya|名古屋/i },
    { key: 'japan', re: /japan|日本/i },
    { key: 'taiwan', re: /taiwan|taipei|taichung|kaohsiung|台灣|臺灣|台北|臺北|台中|高雄/i },
    { key: 'korea', re: /korea|seoul|busan|jeju|韓國|首爾|釜山|濟州/i },
    { key: 'thailand', re: /thailand|bangkok|phuket|chiang mai|samui|泰國|曼谷|普吉|清邁|蘇美/i },
    { key: 'indonesia', re: /indonesia|bali|ubud|jakarta|印尼|峇里島|烏布/i },
    { key: 'singapore', re: /singapore|新加坡/i },
    { key: 'vietnam', re: /vietnam|hanoi|ho chi minh|saigon|danang|da nang|phu quoc|越南|河內|胡志明|峴港|富國島/i },
    { key: 'malaysia', re: /malaysia|kuala lumpur|penang|langkawi|馬來西亞|吉隆坡|檳城|蘭卡威/i },
    { key: 'philippines', re: /philippines|manila|palawan|boracay|菲律賓|馬尼拉|巴拉望/i },
    { key: 'cambodia', re: /cambodia|siem reap|phnom penh|柬埔寨|暹粒|金邊/i },
    { key: 'laos', re: /laos|luang prabang|寮國|龍坡邦/i },
    { key: 'bhutan', re: /bhutan|paro|thimphu|不丹/i }
  ];

  function analyzeIntent(question) {
    var q = String(question || '').trim();
    var ql = q.toLowerCase();

    var wantsHotel = /hotel|ryokan|resort|stay|room|suite|spa|onsen|hot spring|pool|fhr|amex|chase|michelin key|keys|check-in|lodge|villa|hyatt|marriott|hilton|ihg|accor|gha|shangri-la|aman|four seasons|ritz-carlton|park hyatt|mandarin oriental|rosewood|six senses|capella|peninsula|hoshino|hoshinoya|edition|st\.?\s*regis|waldorf|conrad|intercontinental|andaz|kimpton|regent|alila|raffles|banyan tree|anantara|mitsui|飯店|酒店|旅館|溫泉|湯屋|水療|泳池|住宿|星鑰|度假村|凱悅|萬豪|希爾頓|洲際|雅高|香格里拉|安縵|四季|麗思卡爾頓|柏悅|文華東方|瑰麗|六善|嘉佩樂|半島|虹夕諾雅|星野|艾迪遜|瑞吉|華爾道夫|康萊德|安達仕|金普頓|麗晶|三井/i.test(q);
    var wantsRestaurant = /restaurant|eat|food|dining|dinner|lunch|breakfast|brunch|meal|hungry|walk-in|walk in|michelin star|chef|tabelog|sushi|ramen|tempura|kaiseki|kappo|yakitori|yakiniku|wagyu|steak|steakhouse|frites|beef|soba|udon|tonkatsu|curry|izakaya|unagi|tofu|yudofu|yuba|shojin|fucha|vegan|vegetarian|plant[- ]based|meatless|french|italian|coffee|cafe|kissaten|tea|matcha|dessert|sweet|cake|pastry|pastries|bakery|boulangerie|bread|croissant|shokupan|toast|sourdough|baguette|brioche|donut|doughnut|chocolate|chocolatier|cacao|taiyaki|dorayaki|takoyaki|butaman|nikuman|dango|ice\s*cream|icecream|gelato|soft\s*serve|sorbet|parfait|kakigori|pancake|hotcake|souffle|soufflé|sando|sandwich|bar|anniversary|celebration|date|餐廳|美食|吃|晚餐|午餐|早餐|餓|免預約|排隊|主廚|壽司|拉麵|天婦羅|懷石|割烹|燒鳥|燒肉|和牛|牛排|鐵板燒|蕎麥|烏龍|豬排|咖哩|居酒屋|鰻魚|豆腐|湯豆腐|湯葉|豆皮|精進|普茶|素食|純素|全素|蔬食|法餐|義式|咖啡|茶|抹茶|甜點|和菓子|麵包|烘焙|吐司|生吐司|可頌|酸種|長棍|巧克力|可可|鯛魚燒|銅鑼燒|人形燒|糰子|章魚燒|肉包|豬肉包|冰淇淋|霜淇淋|雪糕|聖代|刨冰|鬆餅|三明治|下午茶|酒吧|紀念日|週年|慶祝|約會/i.test(q);

    // "hotel with best michelin chef" should consider BOTH hotels and restaurants unless strictly one
    var wantsHotelDining = /(hotel|ryokan|resort|飯店|旅館).*(chef|michelin|dining|restaurant|food|主廚|米其林|餐廳)/i.test(q);

    var matchedLocations = [];
    LOCATION_PATTERNS.forEach(function (lp) {
      if (lp.re.test(q)) matchedLocations.push(lp.key);
    });

    // Extract meaningful search tokens (English words >= 3 chars or CJK 2+ char chunks)
    var tokens = [];
    var normalizedForTokens = ql.replace(/\bicecream\b/g, 'ice cream');
    var enWords = normalizedForTokens.match(/[a-z]{3,}/g) || [];
    var stop = {
      the: 1, and: 1, for: 1, with: 1, near: 1, best: 1, good: 1, what: 1, which: 1, where: 1,
      are: 1, you: 1, would: 1, suggest: 1, recommend: 1, can: 1, have: 1, has: 1, right: 1, now: 1,
      maybe: 1, open: 1, hotel: 1, hotels: 1, restaurant: 1, restaurants: 1, that: 1, this: 1, from: 1,
      like: 1, want: 1, ice: 1, cream: 1, japanese: 1, store: 1, shop: 1, spot: 1, spots: 1, place: 1, places: 1
    };
    enWords.forEach(function (w) {
      if (!stop[w] && tokens.indexOf(w) === -1) tokens.push(w);
    });
    var zhChunks = q.match(/[\u4e00-\u9fff]{2,4}/g) || [];
    zhChunks.forEach(function (w) {
      if (tokens.indexOf(w) === -1) tokens.push(w);
    });

    return {
      raw: q,
      lower: ql,
      wantsHotel: wantsHotel,
      wantsRestaurant: wantsRestaurant,
      wantsHotelDining: wantsHotelDining,
      wantsNear: /near me|nearby|around here|close by|walking|near my hotel|my hotel|near the hotel|附近|周邊|旁邊|飯店附近|走路|步行/i.test(q),
      wantsWalkIn: /walk-in|walk in|walkin|no reservation|without reservation|drop in|spontaneous|queue|line up|免預約|免訂位|不用預約|排隊|現場/i.test(q),
      wantsEasyBook: /easy|online|last minute|tonight|tomorrow|好訂|線上訂|今晚|明天/i.test(q),
      wantsOpenNow: /open now|open right now|open today|right now|tonight|today|currently open|現在|目前|有開|營業|今晚|今天/i.test(q),
      wantsLunch: /lunch|midday|noon|午餐|中午/i.test(q),
      wantsDinner: /dinner|tonight|evening|supper|晚餐|今晚|晚上/i.test(q),
      wantsBreakfast: /breakfast|morning|brunch|早餐|早上/i.test(q),
      wantsAnniversary: /anniversary|romantic|celebrat|proposal|birthday|date night|special occasion|honeymoon|紀念日|週年|浪漫|慶祝|求婚|生日|約會|蜜月/i.test(q),
      wantsSpa: /spa|onsen|hot spring|thermal|wellness|massage|pool|sauna|bath|溫泉|水療|湯屋|泡湯|按摩|泳池/i.test(q),
      wantsMichelinChef: /michelin|chef|3-star|3 star|three star|2-star|two star|starred|fine dining|haute|gold|apex|splurge|米其林|主廚|三星|二星|頂級|星級|金賞/i.test(q),
      wantsCoffeeTea: /coffee|cafe|kissaten|espresso|roast|tea|matcha|teahouse|咖啡|喫茶|茶房|茶室|抹茶/i.test(q),
      wantsIceCream: /ice\s*cream|icecream|gelato|gelateria|soft\s*serve|soft-serve|sorbet|glace|kakigori|shaved\s*ice|冰淇淋|義式冰淇淋|霜淇淋|雪糕|雪酪|刨冰/i.test(q),
      wantsPancake: /pancake|hotcake|souffle|soufflé|鬆餅|厚鬆餅|熱鬆餅|舒芙蕾/i.test(q),
      wantsBakery: /bakery|boulangerie|bread|croissant|shokupan|toast|sourdough|baguette|brioche|pastry|pastries|麵包|烘焙|吐司|生吐司|可頌|酸種|長棍/i.test(q),
      wantsChocolate: /chocolate|chocolatier|cacao|truffle|bonbon|gateau\s*chocolat|巧克力|可可/i.test(q),
      wantsFruitSando: /fruit\s*sando|fruit\s*sandwich|fruit\s*parlor|水果三明治|果物/i.test(q),
      wantsDessert: /dessert|sweet|cake|pastry|wagashi|parfait|gelato|ice\s*cream|icecream|soft\s*serve|pancake|hotcake|chocolate|taiyaki|dorayaki|dango|bakery|甜點|和菓子|蛋糕|甜品|下午茶|冰淇淋|霜淇淋|聖代|鬆餅|鯛魚燒|銅鑼燒|糰子/i.test(q),
      wantsCasual: /casual|quick|cheap|budget|affordable|ramen|soba|udon|tonkatsu|yakitori|curry|izakaya|pizza|gyoza|takoyaki|butaman|nikuman|拉麵|蕎麥|烏龍|豬排|燒鳥|咖哩|居酒屋|章魚燒|肉包|平價|輕鬆|日常/i.test(q),
      wantsSushi: /sushi|omakase|壽司|鮨|板前/i.test(q),
      wantsRamen: /ramen|tsukemen|chuka soba|拉麵|沾麵|中華麵/i.test(q),
      wantsSobaUdon: /soba|udon|蕎麥|烏龍/i.test(q),
      wantsTonkatsu: /tonkatsu|katsu(?!\s*sando)|yoshoku|omurice|豬排|洋食|蛋包飯/i.test(q),
      wantsYakitori: /yakitori|kushiyaki|燒鳥|串燒/i.test(q),
      wantsCurry: /curry|biryani|biriyani|咖哩/i.test(q),
      wantsEggSando: /egg\s*sando|egg\s*sandwich|tamago\s*sando|tamago\s*sandwich|tamago-yaki\s*sandwich|玉子三明治|蛋三明治|厚蛋三明治/i.test(q),
      wantsKatsuSando: /katsu\s*sando|katsu\s*sandwich|cutlet\s*sandwich|豬排三明治|和牛三明治/i.test(q),
      wantsSteak: /steakhouse|steak|steaks|frites|sirloin|ribeye|tenderloin|chateaubriand|filet\s*mignon|bifteck|teppanyaki|牛排館|牛排|鐵板燒|菲力|沙朗/i.test(q),
      wantsWagyu: /wagyu|yakiniku|steak|steakhouse|beef|sukiyaki|shabu|和牛|燒肉|牛排|壽喜燒|涮涮鍋/i.test(q),
      wantsTempura: /tempura|天婦羅|天ぷら/i.test(q),
      wantsKaiseki: /kaiseki|kappo|懷石|會席|割烹/i.test(q),
      wantsFrench: /french|bistro|法餐|法式|法國菜/i.test(q),
      wantsItalian: /italian|pasta|義式|義大利/i.test(q),
      wantsPizza: /pizza|pizzeria|neapolitan|披薩|比薩/i.test(q),
      wantsIzakaya: /izakaya|sake bar|居酒屋/i.test(q),
      wantsChinese: /chinese|dim sum|cantonese|sichuan|中餐|中華|粵菜|川菜/i.test(q),
      wantsUnagi: /unagi|eel|crab|fugu|鰻魚|螃蟹|河豚/i.test(q),
      wantsTofuShojin: /tofu|yudofu|yuba|shojin|fucha|goma[- ]?dofu|豆腐|湯豆腐|湯葉|豆皮|精進|普茶/i.test(q),
      wantsVegan: /\bvegan\b|plant[- ]based|純素|全素/i.test(q),
      wantsVegetarian: /\bvegetarian\b|veggie|meatless|meat[- ]free|素食|蔬食|蛋奶素/i.test(q),
      wantsFamily: /kid|child|children|family|baby|toddler|親子|小孩|兒童|家庭|帶小孩/i.test(q),
      wantsFhr: /fhr|amex|american express|運通/i.test(q),
      wantsChase: /chase|the edit/i.test(q),
      wantsKey: /michelin key|keys|星鑰/i.test(q),
      wantsNewHotel: /new hotel|newest|newly opened|recently opened|2025|2026|新開幕|最新飯店|最新開幕/i.test(q),
      wantsShortlist: /shortlist|saved|my list|bookmark|清單|收藏|口袋名單/i.test(q),
      locations: matchedLocations,
      tokens: tokens
    };
  }

  function locationMatches(blob, locKeys) {
    if (!locKeys || locKeys.length === 0) return false;
    for (var i = 0; i < locKeys.length; i++) {
      var k = locKeys[i];
      for (var j = 0; j < LOCATION_PATTERNS.length; j++) {
        if (LOCATION_PATTERNS[j].key === k && LOCATION_PATTERNS[j].re.test(blob)) {
          return true;
        }
      }
    }
    return false;
  }

  function detectReplyLang(question) {
    var q = String(question || '');
    if (/[\u4e00-\u9fff]/.test(q)) return 'zh-TW';
    if (/[a-zA-Z]{3,}/.test(q)) return 'en';
    return getLang();
  }

  function getRecentPickedIds() {
    var ids = [];
    var seen = {};
    var assistantCount = 0;
    for (var i = state.messages.length - 1; i >= 0 && assistantCount < 2; i--) {
      var m = state.messages[i];
      if (m.role === 'assistant' && !m.error && Array.isArray(m.picks) && m.picks.length > 0) {
        assistantCount++;
        for (var p = 0; p < m.picks.length; p++) {
          var pid = m.picks[p].id;
          if (pid && !seen[pid]) {
            seen[pid] = true;
            ids.push(pid);
          }
        }
      }
    }
    return ids;
  }

  function getLatestPickedIds() {
    for (var i = state.messages.length - 1; i >= 0; i--) {
      var m = state.messages[i];
      if (m.role === 'assistant' && !m.error && Array.isArray(m.picks) && m.picks.length > 0) {
        return m.picks.map(function (p) { return p.id; }).filter(Boolean);
      }
    }
    return [];
  }

  function isFollowUpQuestion(question, recentIds, intent) {
    if (!recentIds || recentIds.length === 0) return false;
    var q = String(question || '').trim();
    // If the traveler explicitly asks for alternatives, more options, or a pairing, do NOT lock to prior venue only
    if (/\b(other|another|else|more|different|instead|alternative|alternatives|similar|nearby|pair|pairing|after|before|compare with|versus|vs)\b|其他|別的|另外|換一家|附近|順便|續攤|搭配|類似|推薦別/i.test(q)) {
      return false;
    }
    // Explicit pronouns / back-references to prior picks
    if (/\b(they|them|their|those|these|both|either|it|its|first one|second one|third one|above|same|mentioned)\b|他們|它們|這幾家|這兩家|這間|這家|那家|上面|剛剛|剛才|第一家|第二家|這幾個/i.test(q)) {
      return true;
    }
    // Short attribute follow-up (e.g., "View walking distance", "open right now?", "how far?", "price?", "dress code?", "how to book?") without naming a new place or cuisine
    var asksNewPlaceOrTopic = intent.locations.length > 0 || intent.wantsSushi || intent.wantsRamen || intent.wantsSobaUdon || intent.wantsTonkatsu || intent.wantsYakitori || intent.wantsCurry || intent.wantsEggSando || intent.wantsKatsuSando || intent.wantsFruitSando || intent.wantsSteak || intent.wantsWagyu || intent.wantsTempura || intent.wantsKaiseki || intent.wantsFrench || intent.wantsItalian || intent.wantsPizza || intent.wantsIzakaya || intent.wantsChinese || intent.wantsUnagi || intent.wantsTofuShojin || intent.wantsVegan || intent.wantsVegetarian || intent.wantsCoffeeTea || intent.wantsIceCream || intent.wantsPancake || intent.wantsBakery || intent.wantsChocolate || intent.wantsDessert || intent.wantsSpa;
    if (!asksNewPlaceOrTopic && q.length <= 72 && (intent.wantsOpenNow || intent.wantsWalkIn || intent.wantsFamily || /hour|open|close|book|reserv|price|cost|budget|far|distance|direction|get there|walk|taxi|dress|kid|child|menu|dish|signature|score|rating|address|tip|營業|有開|公休|預約|訂位|價位|多遠|多久|距離|步行|走路|計程車|怎麼去|怎麼走|地址|菜單|招牌|必點|評分|注意事項/i.test(q))) {
      return true;
    }
    return false;
  }

  function selectCandidates(question, anchor, timeCtx, recentPickIds, replyLang) {
    var intent = analyzeIntent(question);
    var latestPickIds = getLatestPickedIds();
    var isFollowUp = isFollowUpQuestion(question, recentPickIds, intent);
    // When answering a direct follow-up (like "View walking distance" or "Is it open?"),
    // focus strictly on the venue(s) from the immediately preceding answer so unrelated spots are never dragged in.
    var activeFollowUpIds = (isFollowUp && latestPickIds.length > 0) ? latestPickIds : (recentPickIds || []);
    var recentSet = {};
    activeFollowUpIds.forEach(function (id) { recentSet[id] = true; });

    var ds = getDiningState();
    var allHotels = getAllHotels();
    var allRestaurants = ds && Array.isArray(ds.restaurants) ? ds.restaurants : [];
    var rawShortlist = (window.state && Array.isArray(window.state.shortlist)) ? window.state.shortlist : [];
    var slSet = new Set(rawShortlist);

    var includeHotels = intent.wantsHotel || !intent.wantsRestaurant || intent.wantsHotelDining;
    var includeRestaurants = intent.wantsRestaurant || !intent.wantsHotel || intent.wantsHotelDining;

    var hotelQuota = includeHotels && includeRestaurants ? 10 : (includeHotels ? MAX_CANDIDATES : 0);
    var restQuota = includeHotels && includeRestaurants ? 14 : (includeRestaurants ? MAX_CANDIDATES : 0);
    if (intent.wantsHotelDining) {
      hotelQuota = 12;
      restQuota = 10;
    }
    if (isFollowUp && activeFollowUpIds.length > 0) {
      // Strict follow-up on the active venue(s): do NOT inject unrelated nearby venues
      hotelQuota = 0;
      restQuota = 0;
    }

    var useDist = anchor && typeof anchor.lat === 'number' && typeof anchor.lng === 'number';
    var scoredHotels = [];
    var scoredRestaurants = [];

    // ── Score Hotels ──
    if (hotelQuota > 0) {
      for (var i = 0; i < allHotels.length; i++) {
        var h = allHotels[i];
        var score = 10;
        var blob = [
          h.name, h.nameZh, h.city, h.cityZh, h.country, h.region,
          h.highlight, h.highlightZh, (h.programs || []).join(' '), (h.chains || []).join(' ')
        ].join(' ');
        var blobLower = blob.toLowerCase();

        var distKm = null;
        if (useDist && typeof h.lat === 'number' && typeof h.lng === 'number') {
          distKm = calcDistanceKm(anchor.lat, anchor.lng, h.lat, h.lng);
          if (intent.wantsNear && intent.locations.length === 0) {
            if (distKm <= 1.5) score += 48;
            else if (distKm <= 5) score += 34;
            else if (distKm <= 20) score += 18;
            else if (distKm <= 80) score += 6;
            else score -= 12;
          } else if (intent.locations.length === 0) {
            // Keep passive anchor distance as a light tie-breaker so guide-wide questions (e.g. best spa/onsen) surface top properties across Japan & Asia
            if (distKm <= 5) score += 5;
            else if (distKm <= 30) score += 2;
          }
        }

        if (intent.locations.length > 0) {
          if (locationMatches(blob, intent.locations)) score += 52;
          else score -= 18;
        }

        if (intent.wantsSpa) {
          if (h.privateOnsen) score += 40;
          if (/spa|onsen|hot spring|thermal|wellness|pool|bath|ryokan|溫泉|水療|湯屋|泳池|露天風呂/i.test(blob)) score += 34;
        }

        if (intent.wantsMichelinChef || intent.wantsHotelDining) {
          if (/michelin|chef|star|gastron|dining|restaurant|sushi|kaiseki|主廚|米其林|星級|料理|餐廳/i.test(blob)) score += 38;
          if (h.michelinKeys >= 3) score += 16;
          else if (h.michelinKeys === 2) score += 10;
        }

        if (intent.wantsAnniversary) {
          if (h.michelinKeys >= 2) score += 22;
          if (h.privateOnsen) score += 14;
          if (/romantic|view|panoram|sanctuary|villa|sunset|private|intimate|luxury|絕景|私人|浪漫|蜜月|奢華/i.test(blob)) score += 18;
        }

        if (intent.wantsFhr && Array.isArray(h.programs) && h.programs.indexOf('amex-fhr') !== -1) score += 30;
        if (intent.wantsChase && Array.isArray(h.programs) && h.programs.indexOf('chase-edit') !== -1) score += 30;
        if (intent.wantsKey && h.michelinKeys > 0) score += 20 + h.michelinKeys * 6;
        if (intent.wantsNewHotel && typeof h.openYear === 'number' && h.openYear >= 2024) score += 34 + (h.openYear - 2023) * 6;
        if (intent.wantsShortlist && slSet.has(h.id)) score += 50;

        // Quality tie-breaker
        if (h.michelinKeys) score += h.michelinKeys * 5;
        if (slSet.has(h.id)) score += 6;

        // Direct token hits (boost chain/brand & hotel name matches strongly)
        for (var t = 0; t < intent.tokens.length; t++) {
          var hTok = intent.tokens[t];
          if (blobLower.indexOf(hTok) !== -1) score += 14;
        }

        scoredHotels.push({ item: h, score: score, distKm: distKm });
      }
      scoredHotels.sort(function (a, b) { return b.score - a.score; });
    }

    // ── Score Restaurants ──
    var tokyoWardKeys = { ginza: 1, roppongi: 1, shibuya: 1, shinjuku: 1, aoyama: 1, ebisu: 1, marunouchi: 1, asakusa: 1 };
    var wantsTokyoWard = intent.locations.some(function (k) { return Boolean(tokyoWardKeys[k]); });
    var hasSpecificDish = Boolean(
      intent.wantsIceCream || intent.wantsSteak || intent.wantsPancake ||
      intent.wantsBakery || intent.wantsChocolate || intent.wantsFruitSando ||
      intent.wantsEggSando || intent.wantsKatsuSando || intent.wantsRamen ||
      intent.wantsSushi || intent.wantsSobaUdon || intent.wantsTonkatsu ||
      intent.wantsYakitori || intent.wantsCurry || intent.wantsTempura ||
      intent.wantsUnagi || intent.wantsTofuShojin || intent.wantsVegan ||
      intent.wantsVegetarian || intent.wantsFrench || intent.wantsItalian ||
      intent.wantsPizza || intent.wantsIzakaya || intent.wantsChinese
    );

    if (restQuota > 0) {
      for (var rIdx = 0; rIdx < allRestaurants.length; rIdx++) {
        var r = allRestaurants[rIdx];
        var rScore = 10;
        var rBlob = [
          r.name, r.nameZh, r.japanese_name, r.prefecture, r.prefecture_zh,
          r.city, r.city_zh, r.neighborhood, r.neighborhood_zh,
          r.cuisine_category, r.cuisine_type, r.cuisine_zh,
          r.description, r.description_zh,
          (r.signature_dishes || []).join(' '),
          (r.suitable_for || []).join(' '),
          r.dietary_tier, r.dietary_note, r.dietary_note_zh,
          r.family_and_children_policy, r.practical_notes
        ].join(' ');
        var rLower = rBlob.toLowerCase();

        var rDist = null;
        if (useDist && typeof r.lat === 'number' && typeof r.lng === 'number') {
          rDist = calcDistanceKm(anchor.lat, anchor.lng, r.lat, r.lng);
          // Only apply strong anchor proximity when user asked "near me" or did NOT name another area/specific dish
          if (intent.wantsNear && intent.locations.length === 0) {
            if (rDist <= 0.8) rScore += 65;
            else if (rDist <= 2.0) rScore += 52;
            else if (rDist <= 5.0) rScore += 34;
            else if (rDist <= 12.0) rScore += 14;
            else rScore -= 24;
          } else if (intent.locations.length === 0) {
            var passiveScale = hasSpecificDish ? 0.25 : 1;
            if (rDist <= 0.8) rScore += Math.round(24 * passiveScale);
            else if (rDist <= 2.0) rScore += Math.round(18 * passiveScale);
            else if (rDist <= 5.0) rScore += Math.round(12 * passiveScale);
            else if (rDist <= 12.0) rScore += Math.round(4 * passiveScale);
          }
        }

        if (intent.locations.length > 0) {
          if (locationMatches(rBlob, intent.locations)) {
            rScore += 50;
          } else if (wantsTokyoWard && /tokyo|東京/i.test(String(r.prefecture || r.city || ''))) {
            // Keep same-city Tokyo alternatives viable (e.g. Nihonbashi steakhouse when asked near Shinjuku)
            rScore += 16;
          } else {
            rScore -= 22;
          }
        }

        var openStatus = evaluateOpenToday(r, timeCtx.jstDay);
        var meals = Array.isArray(r.meal_periods) ? r.meal_periods : [];

        if (intent.wantsOpenNow) {
          if (openStatus === 'closed') rScore -= 55;
          else if (openStatus === 'open') rScore += 28;
          else if (openStatus === 'irregular') rScore += 4;

          if (meals.indexOf(timeCtx.mealPeriod) !== -1) rScore += 24;
          else if (timeCtx.mealPeriod === 'afternoon' && (r.cuisine_category === 'coffee-kissaten' || r.cuisine_category === 'tea-salon' || r.cuisine_category === 'dessert-sweets' || r.cuisine_category === 'bakery-cafe')) {
            rScore += 20;
          }
        }

        if (intent.wantsLunch && meals.indexOf('lunch') !== -1) rScore += 22;
        if (intent.wantsDinner && meals.indexOf('dinner') !== -1) rScore += 22;
        if (intent.wantsBreakfast && meals.indexOf('breakfast') !== -1) rScore += 26;

        if (intent.wantsWalkIn) {
          if (r.booking_difficulty === 'walk-in') rScore += 75;
          else if (r.booking_difficulty === 'easy-online') rScore -= 25;
          else if (r.booking_difficulty === 'regulars-only') rScore -= 65;
          else rScore -= 50;
        } else if (intent.wantsEasyBook) {
          if (r.booking_difficulty === 'easy-online' || r.booking_difficulty === 'walk-in') rScore += 26;
          else if (r.booking_difficulty === 'regulars-only') rScore -= 30;
        }

        if (intent.wantsAnniversary) {
          var sfStr = (r.suitable_for || []).join(' ');
          if (/anniversary|romantic|celebrat|proposal|milestone/i.test(sfStr)) rScore += 44;
          if (r.michelin_stars >= 2) rScore += 22;
          else if (r.michelin_stars === 1) rScore += 12;
          if (r.tabelog_award === 'gold') rScore += 18;
          else if (r.tabelog_award === 'silver') rScore += 12;
          if (r.pillar === 3 || r.cuisine_category === 'ramen' || r.cuisine_category === 'curry') rScore -= 18;
        }

        if (intent.wantsMichelinChef) {
          if (r.michelin_stars === 3) rScore += 45;
          else if (r.michelin_stars === 2) rScore += 32;
          else if (r.michelin_stars === 1) rScore += 18;
          if (r.tabelog_award === 'gold') rScore += 26;
        }

        if (intent.wantsCoffeeTea) {
          if (r.cuisine_category === 'coffee-kissaten' || r.cuisine_category === 'tea-salon') rScore += 58;
          else rScore -= 14;
        }

        if (intent.wantsIceCream) {
          var iceText = [r.name, r.cuisine_type, r.cuisine_zh, r.description, (r.signature_dishes || []).join(' ')].join(' ');
          if (/gelateria|gelato|ice\s*cream|soft[\s-]serve|artisanal\s*glace|冰淇淋|義式冰淇淋|霜淇淋|雪糕/i.test(iceText)) {
            rScore += 115;
            if (/gelateria|gelato|soft[\s-]serve|冰淇淋|霜淇淋/i.test(String(r.name || '') + ' ' + String(r.cuisine_type || ''))) {
              rScore += 28;
            }
            if (r.cuisine_category === 'dessert-sweets' || r.cuisine_category === 'tea-salon') {
              rScore += 18;
            }
          } else if (/parfait|kakigori|sorbet|聖代|刨冰/i.test(iceText)) {
            rScore += 45;
          } else {
            rScore -= 48;
          }
        } else if (intent.wantsPancake) {
          var panText = [r.name, r.cuisine_type, r.cuisine_zh, r.description, (r.signature_dishes || []).join(' ')].join(' ');
          if (/pancake|hotcake|souffle|soufflé|鬆餅|厚鬆餅|熱鬆餅|舒芙蕾/i.test(panText)) {
            rScore += 120;
            if (/pancake|hotcake|souffle|soufflé|鬆餅|厚鬆餅|舒芙蕾/i.test(String(r.name || '') + ' ' + String(r.cuisine_type || ''))) {
              rScore += 28;
            }
          } else if (r.cuisine_category === 'dessert-sweets' || r.cuisine_category === 'coffee-kissaten' || r.cuisine_category === 'tea-salon') {
            rScore += 10;
          } else {
            rScore -= 45;
          }
        } else if (intent.wantsBakery) {
          var bakText = [r.name, r.cuisine_type, r.cuisine_zh, r.description, (r.signature_dishes || []).join(' ')].join(' ');
          if (r.cuisine_category === 'bakery-cafe') {
            rScore += 130;
          } else if (/bakery|boulangerie|croissant|shokupan|sourdough|baguette|bread|麵包|烘焙|吐司|可頌/i.test(bakText)) {
            rScore += 70;
          } else {
            rScore -= 45;
          }
        } else if (intent.wantsChocolate) {
          var chocText = [r.name, r.cuisine_type, r.cuisine_zh, r.description, (r.signature_dishes || []).join(' ')].join(' ');
          if (/chocolat|cacao|truffle|bonbon|巧克力|可可/i.test(String(r.name || '') + ' ' + String(r.cuisine_type || '') + ' ' + String(r.cuisine_zh || ''))) {
            rScore += 135;
          } else if (/chocolat|cacao|巧克力|可可/i.test(chocText)) {
            rScore += 75;
          } else {
            rScore -= 45;
          }
        } else if (intent.wantsFruitSando) {
          var fsText = [r.name, r.cuisine_type, r.cuisine_zh, r.description, (r.signature_dishes || []).join(' ')].join(' ');
          if (/fruit\s*sando|fruit\s*sandwich|fruit\s*parlor|水果三明治|果物/i.test(fsText)) {
            rScore += 130;
          } else {
            rScore -= 45;
          }
        } else if (intent.wantsDessert) {
          if (r.cuisine_category === 'dessert-sweets' || r.cuisine_category === 'tea-salon') rScore += 54;
          else if (r.cuisine_category === 'bakery-cafe') rScore += 28;
          else rScore -= 10;
        }

        if (intent.wantsCasual) {
          if (r.pillar === 3 || r.booking_difficulty === 'walk-in') rScore += 26;
          if (/ramen|soba-udon|tonkatsu-yoshoku|yakitori|curry|pizza|izakaya/.test(r.cuisine_category || '')) rScore += 24;
        }

        if (intent.wantsSushi && r.cuisine_category === 'sushi') rScore += 52;
        if (intent.wantsRamen) {
          if (r.cuisine_category === 'ramen') rScore += 70;
          else rScore -= 35;
        }
        if (intent.wantsSobaUdon && r.cuisine_category === 'soba-udon') rScore += 55;
        if (intent.wantsTonkatsu && r.cuisine_category === 'tonkatsu-yoshoku') rScore += 52;
        if (intent.wantsYakitori && r.cuisine_category === 'yakitori') rScore += 55;
        if (intent.wantsCurry && r.cuisine_category === 'curry') rScore += 55;
        if (intent.wantsEggSando) {
          if (/tamago-yaki\s*sandwich|egg\s*sandwich|egg\s*sando|tamago\s*sando|玉子三明治|蛋三明治|厚蛋三明治/i.test(rBlob)) {
            rScore += 95;
          } else {
            rScore -= 40;
          }
        }
        if (intent.wantsKatsuSando) {
          if (/katsu\s*sando|katsu\s*sandwich|cutlet\s*sandwich|豬排三明治|和牛三明治/i.test(rBlob)) {
            rScore += 90;
          } else {
            rScore -= 35;
          }
        }
        if (intent.wantsSteak) {
          var steakHead = String(r.name || '') + ' ' + String(r.cuisine_type || '') + ' ' + String(r.cuisine_zh || '');
          var steakBody = steakHead + ' ' + String(r.description || '') + ' ' + (r.signature_dishes || []).join(' ');
          if (/steakhouse|bifteck|wagyu\s*steak|beef\s*steak|teppanyaki|牛排館|炭火牛排|和牛牛排|鐵板燒/i.test(steakHead)) {
            rScore += 130;
          } else if (/\bsteak\b|chateaubriand|sirloin|ribeye|tenderloin|牛排/i.test(steakBody) && !/hamburger\s*steak/i.test(steakBody)) {
            rScore += 90;
          } else if (r.cuisine_category === 'wagyu-yakiniku') {
            rScore += 55;
          } else if (/hamburger\s*steak/i.test(steakBody)) {
            rScore += 35;
          } else {
            rScore -= 55;
          }
        } else if (intent.wantsWagyu && r.cuisine_category === 'wagyu-yakiniku') {
          rScore += 48;
        }
        if (intent.wantsTempura && r.cuisine_category === 'tempura') rScore += 48;
        if (intent.wantsKaiseki && r.cuisine_category === 'kaiseki-kappo') rScore += 46;
        if (intent.wantsFrench && r.cuisine_category === 'french') rScore += 48;
        if (intent.wantsItalian && r.cuisine_category === 'italian') rScore += 48;
        if (intent.wantsPizza) {
          if (r.cuisine_category === 'pizza') rScore += 75;
          else rScore -= 25;
        }
        if (intent.wantsIzakaya) {
          if (r.cuisine_category === 'izakaya') rScore += 75;
          else rScore -= 20;
        }
        if (intent.wantsChinese && r.cuisine_category === 'chinese-asian') rScore += 48;
        if (intent.wantsUnagi && r.cuisine_category === 'unagi-fugu-crab') rScore += 48;
        if (intent.wantsTofuShojin) {
          if (r.cuisine_category === 'tofu-shojin') rScore += 95;
          else if (/tofu|yudofu|yuba|shojin|豆腐|湯葉|精進/i.test(rBlob)) rScore += 30;
          else rScore -= 30;
        }
        if (intent.wantsVegan) {
          if (r.dietary_tier === 'vegan') rScore += 115;
          else if (r.dietary_tier === 'veg-on-request') rScore += 35;
          else if (r.dietary_tier === 'vegetarian') rScore += 15;
          else rScore -= 65;
        } else if (intent.wantsVegetarian) {
          if (r.dietary_tier === 'vegan' || r.dietary_tier === 'vegetarian') rScore += 100;
          else if (r.dietary_tier === 'veg-on-request') rScore += 60;
          else rScore -= 55;
        }

        if (intent.wantsFamily) {
          var fam = String(r.family_and_children_policy || '');
          if (/welcome|family|kid|child|private room/i.test(fam) && !/no children|adults only/i.test(fam)) rScore += 24;
          if (/no children|adults only|not suitable/i.test(fam)) rScore -= 30;
        }

        if (intent.wantsShortlist && slSet.has(r.id)) rScore += 52;

        // Quality tie-breaker
        if (r.michelin_stars) rScore += r.michelin_stars * 4;
        if (r.tabelog_score && r.tabelog_score >= 4.0) rScore += 6;
        if (slSet.has(r.id)) rScore += 5;

        for (var rt = 0; rt < intent.tokens.length; rt++) {
          var tok = intent.tokens[rt];
          if (/^[a-z]+$/.test(tok) && tok.length <= 4) {
            if (new RegExp('(?:^|[^a-z])' + tok + '(?:$|[^a-z])').test(rLower)) rScore += 10;
          } else if (rLower.indexOf(tok) !== -1) {
            rScore += 10;
          }
        }

        scoredRestaurants.push({ item: r, score: rScore, distKm: rDist, openStatus: openStatus });
      }
      scoredRestaurants.sort(function (a, b) { return b.score - a.score; });
    }

    // Build compact candidate payloads — ALWAYS pin previously recommended venues first
    var lang = replyLang || getLang();
    var candidates = [];
    var addedIds = {};

    function pushHotelCandidate(h, distKm, isPrev) {
      if (!h || addedIds[h.id]) return;
      addedIds[h.id] = true;
      var c = {
        id: h.id,
        type: 'hotel',
        name: h.name,
        nameZh: h.nameZh || undefined,
        city: (lang === 'zh-TW' && h.cityZh ? h.cityZh : h.city) || '',
        country: h.country || '',
        michelinKeys: h.michelinKeys || 0,
        programs: Array.isArray(h.programs) ? h.programs : [],
        chains: Array.isArray(h.chains) ? h.chains : [],
        openYear: typeof h.openYear === 'number' ? h.openYear : undefined,
        privateOnsen: Boolean(h.privateOnsen),
        summary: (lang === 'zh-TW' && h.highlightZh ? h.highlightZh : h.highlight) || '',
        inShortlist: slSet.has(h.id) || undefined,
        previouslyRecommended: isPrev || undefined
      };
      if (distKm !== null && isFinite(distKm)) {
        c.distKm = Math.round(distKm * 10) / 10;
        c.walkMin = Math.max(1, Math.round(distKm * 15));
        c.taxiMin = Math.max(3, Math.round(distKm * 3.2 + 2));
      }
      candidates.push(c);
    }

    function pushRestaurantCandidate(r, distKm, openStatus, isPrev) {
      if (!r || addedIds[r.id]) return;
      addedIds[r.id] = true;
      var sig = lang === 'zh-TW' && Array.isArray(r.signature_dishes_zh) && r.signature_dishes_zh.length
        ? r.signature_dishes_zh.slice(0, 3).join(', ')
        : (Array.isArray(r.signature_dishes) ? r.signature_dishes.slice(0, 3).join(', ') : '');
      var c = {
        id: r.id,
        type: 'restaurant',
        name: r.name,
        nameZh: r.nameZh || r.japanese_name || undefined,
        city: r.prefecture || r.city || '',
        neighborhood: (lang === 'zh-TW' && r.neighborhood_zh ? r.neighborhood_zh : r.neighborhood) || '',
        country: r.country || 'Japan',
        cuisine: (lang === 'zh-TW' && r.cuisine_zh ? r.cuisine_zh : r.cuisine_type) || r.cuisine_category || '',
        michelinAward: (r.michelin_award && r.michelin_award !== 'none') ? r.michelin_award : (r.michelin_stars ? r.michelin_stars + '-star' : undefined),
        tabelogScore: r.tabelog_score || undefined,
        tabelogAward: (r.tabelog_award && r.tabelog_award !== 'none') ? r.tabelog_award : undefined,
        bookingDifficulty: r.booking_difficulty || undefined,
        bookingStrategy: (lang === 'zh-TW' && r.booking_strategy_zh ? r.booking_strategy_zh : r.booking_strategy) || undefined,
        practicalNotes: (lang === 'zh-TW' && r.practical_notes_zh ? r.practical_notes_zh : r.practical_notes) || undefined,
        mealPeriods: Array.isArray(r.meal_periods) ? r.meal_periods : [],
        closedDays: Array.isArray(r.closed_days) ? r.closed_days : [],
        openToday: openStatus || evaluateOpenToday(r, timeCtx.jstDay),
        priceRange: r.estimated_budget_jpy || r.price_range || undefined,
        suitableFor: Array.isArray(r.suitable_for) ? r.suitable_for.slice(0, 4) : [],
        dietaryTier: r.dietary_tier || undefined,
        dietaryNote: (lang === 'zh-TW' && r.dietary_note_zh ? r.dietary_note_zh : r.dietary_note) || undefined,
        familyPolicy: (lang === 'zh-TW' && r.family_and_children_policy_zh ? r.family_and_children_policy_zh : r.family_and_children_policy) || undefined,
        summary: (lang === 'zh-TW' && r.description_zh ? r.description_zh : r.description) || '',
        signature: sig || undefined,
        inShortlist: slSet.has(r.id) || undefined,
        previouslyRecommended: isPrev || undefined
      };
      if (distKm !== null && isFinite(distKm)) {
        c.distKm = Math.round(distKm * 10) / 10;
        c.walkMin = Math.max(1, Math.round(distKm * 15));
        c.taxiMin = Math.max(3, Math.round(distKm * 3.2 + 2));
      }
      candidates.push(c);
    }

    // 1. Pin previously recommended venues first so follow-up questions ALWAYS have full data
    activeFollowUpIds.forEach(function (pid) {
      var found = lookupVenue(pid);
      if (!found) return;
      var v = found.data;
      var dKm = useDist && typeof v.lat === 'number' && typeof v.lng === 'number'
        ? calcDistanceKm(anchor.lat, anchor.lng, v.lat, v.lng)
        : null;
      if (found.kind === 'restaurant') {
        pushRestaurantCandidate(v, dKm, evaluateOpenToday(v, timeCtx.jstDay), true);
      } else {
        pushHotelCandidate(v, dKm, true);
      }
    });

    // 2. Append top scored matches
    scoredHotels.slice(0, hotelQuota).forEach(function (entry) {
      pushHotelCandidate(entry.item, entry.distKm, Boolean(recentSet[entry.item.id]));
    });

    // When user explicitly asks for walk-in (and it's not a follow-up), filter out non-walk-in restaurants if true walk-ins exist
    var finalRestaurants = scoredRestaurants;
    if (intent.wantsWalkIn && !isFollowUp) {
      var strictWalkIns = scoredRestaurants.filter(function (entry) {
        return entry.item.booking_difficulty === 'walk-in';
      });
      if (strictWalkIns.length > 0) {
        finalRestaurants = strictWalkIns;
      }
    }
    // When user asks strictly for vegan/vegetarian (without also asking for general tofu spots), prioritize verified dietary venues
    if ((intent.wantsVegan || intent.wantsVegetarian) && !intent.wantsTofuShojin && !isFollowUp) {
      var verifiedDietary = finalRestaurants.filter(function (entry) {
        return Boolean(entry.item.dietary_tier);
      });
      if (verifiedDietary.length > 0) {
        finalRestaurants = verifiedDietary;
      }
    }

    finalRestaurants.slice(0, restQuota).forEach(function (entry) {
      pushRestaurantCandidate(entry.item, entry.distKm, entry.openStatus, Boolean(recentSet[entry.item.id]));
    });

    return {
      intent: intent,
      isFollowUp: isFollowUp,
      candidates: candidates.slice(0, MAX_CANDIDATES + 6),
      totalHotels: allHotels.length,
      totalRestaurants: allRestaurants.length
    };
  }

  // ── 5. VENUE LOOKUP & INTERACTION HELPERS ────────────────────
  function lookupVenue(id, type) {
    var ds = getDiningState();
    if (type === 'restaurant' || id >= 10001) {
      if (ds && ds.restaurantsById && ds.restaurantsById[id]) {
        return { kind: 'restaurant', data: ds.restaurantsById[id] };
      }
    }
    if (ds && ds.hotelsById && ds.hotelsById[id]) {
      return { kind: 'hotel', data: ds.hotelsById[id] };
    }
    var hotels = getAllHotels();
    for (var i = 0; i < hotels.length; i++) {
      if (hotels[i].id === id) return { kind: 'hotel', data: hotels[i] };
    }
    return null;
  }

  function buildGoogleMapsUrl(kind, venue) {
    if (kind === 'restaurant' && venue.google_maps_url && /^https?:\/\//i.test(venue.google_maps_url)) {
      return venue.google_maps_url;
    }
    var q = venue.name + ' ' + (venue.city || venue.prefecture || '') + ' ' + (venue.country || '');
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q.trim());
  }

  function formatBookingLabel(diff) {
    var t = ct();
    if (diff === 'walk-in') return t.walkIn;
    if (diff === 'easy-online') return t.easyOnline;
    if (diff === 'concierge') return t.concierge;
    if (diff === 'hard') return t.hardBook;
    if (diff === 'regulars-only') return t.regularsOnly;
    return '';
  }

  function formatDistSnippet(venue, anchor) {
    if (!anchor || typeof anchor.lat !== 'number' || typeof venue.lat !== 'number') return '';
    var km = calcDistanceKm(anchor.lat, anchor.lng, venue.lat, venue.lng);
    if (!isFinite(km) || km > 60) return '';
    var t = ct();
    if (km <= 1.6) {
      var mins = Math.max(1, Math.round(km * 15));
      return mins + ' ' + t.walkUnit;
    }
    var taxi = Math.max(4, Math.round(km * 3.2 + 2));
    return taxi + ' ' + t.taxiUnit;
  }

  // ── 6. REQUEST GPS FROM CONCIERGE ────────────────────────────
  function activateGpsAnchor() {
    var ds = getDiningState();
    var t = ct();
    if (ds && ds.userGps && typeof ds.userGps.lat === 'number') {
      state.anchorMode = 'gps';
      renderAnchorBar();
      return;
    }
    if (!navigator.geolocation) {
      if (typeof showToast === 'function') showToast(t.gpsDenied);
      state.anchorMode = 'all';
      renderAnchorBar();
      return;
    }
    state.locatingGps = true;
    renderAnchorBar();
    navigator.geolocation.getCurrentPosition(
      function (pos) {
        state.locatingGps = false;
        if (ds) {
          ds.userGps = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            accuracy: pos.coords.accuracy
          };
        }
        state.anchorMode = 'gps';
        renderAnchorBar();
      },
      function () {
        state.locatingGps = false;
        state.anchorMode = 'all';
        renderAnchorBar();
        if (typeof showToast === 'function') showToast(t.gpsDenied);
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 120000 }
    );
  }

  function activateHotelAnchor() {
    var hotel = getActiveBaseHotel();
    if (!hotel) {
      if (typeof showToast === 'function') showToast(ct().noHotelToast);
      return;
    }
    state.anchorMode = 'hotel';
    renderAnchorBar();
  }

  // ── 7. OFFLINE / LOCAL GUIDE FALLBACK + SEND QUESTION ────────
  function formatLocalAward(award, lang) {
    if (!award || award === 'none') return '';
    var a = String(award).trim().toLowerCase();
    if (a === '3-star') return lang === 'zh-TW' ? '米其林三星' : 'Michelin 3-Star';
    if (a === '2-star') return lang === 'zh-TW' ? '米其林二星' : 'Michelin 2-Star';
    if (a === '1-star') return lang === 'zh-TW' ? '米其林一星' : 'Michelin 1-Star';
    if (a === 'bib-gourmand' || a === 'bib gourmand') return lang === 'zh-TW' ? '必比登推介' : 'Bib Gourmand';
    if (a === 'selected') return lang === 'zh-TW' ? '米其林入選' : 'Michelin Selected';
    return String(award);
  }

  function buildLocalPickSummary(c, lang) {
    var parts = [];
    if (c.type === 'restaurant') {
      var mLabel = formatLocalAward(c.michelinAward, lang);
      if (mLabel) parts.push(mLabel);
      else if (c.tabelogAward && c.tabelogAward !== 'none') parts.push('Tabelog ' + c.tabelogAward.charAt(0).toUpperCase() + c.tabelogAward.slice(1));
      else if (c.tabelogScore) parts.push('Tabelog ' + c.tabelogScore);
      if (c.signature) parts.push((lang === 'zh-TW' ? '招牌：' : 'Known for: ') + c.signature);
      if (!parts.length && c.summary) parts.push(c.summary);
    } else {
      if (c.summary) parts.push(c.summary);
    }
    var joined = parts.join(' · ').trim();
    if (joined.length > 150) joined = joined.slice(0, 147).trim() + '…';
    return joined;
  }

  function buildLocalHighlightTag(c, lang) {
    if (c.type === 'restaurant') {
      if (c.bookingDifficulty === 'walk-in') return lang === 'zh-TW' ? '免預約' : 'Walk-in';
      var mLabel = formatLocalAward(c.michelinAward, lang);
      if (mLabel) return mLabel.slice(0, 22);
      if (c.tabelogScore) return 'Tabelog ' + c.tabelogScore;
      return c.cuisine ? String(c.cuisine).slice(0, 20) : '';
    }
    if (c.michelinKeys) return c.michelinKeys + (lang === 'zh-TW' ? ' 星鑰' : ' Key' + (c.michelinKeys > 1 ? 's' : ''));
    if (c.privateOnsen) return lang === 'zh-TW' ? '私人溫泉' : 'Private Onsen';
    if (Array.isArray(c.programs) && c.programs.indexOf('amex-fhr') !== -1) return 'Amex FHR';
    return lang === 'zh-TW' ? '精選飯店' : 'Curated Stay';
  }

  function buildOfflineFallbackResponse(question, pre, anchor, timeCtx, replyLang, reasonType) {
    var copy = COPY[replyLang] || ct();
    var cands = Array.isArray(pre && pre.candidates) ? pre.candidates : [];
    if (cands.length === 0) return null;

    var limit = pre.isFollowUp ? 3 : 4;
    var selected = cands.slice(0, limit);
    var picks = selected.map(function (c) {
      return {
        id: c.id,
        type: c.type,
        highlightTag: buildLocalHighlightTag(c, replyLang),
        reason: buildLocalPickSummary(c, replyLang)
      };
    });

    var intro = reasonType === 'offline'
      ? copy.localModeOffline
      : (reasonType === 'timeout' ? copy.localModeBusy : copy.localModeUnreachable);

    var followUps = replyLang === 'zh-TW'
      ? [
          pre.intent && pre.intent.wantsHotel ? '附近免預約的美食推薦？' : '附近有哪些星級飯店？',
          '只看免預約排隊的餐廳'
        ]
      : [
          pre.intent && pre.intent.wantsHotel ? 'Best walk-in restaurants nearby' : 'Top luxury hotels nearby',
          'Show walk-in spots only'
        ];

    return {
      role: 'assistant',
      text: intro,
      picks: picks,
      followUps: followUps,
      sources: [],
      liveWebChecked: false,
      localFallback: true,
      retryQuestion: question,
      anchorSnapshot: anchor,
      timeCtx: timeCtx,
      askedOpenNow: Boolean(pre.intent && pre.intent.wantsOpenNow)
    };
  }

  async function sendQuestion(rawQuestion) {
    var q = String(rawQuestion || '').trim();
    if (!q || state.loading) return;

    var inputEl = document.getElementById('concierge-input');
    if (inputEl) {
      inputEl.value = '';
      inputEl.style.height = '';
    }

    var intentPreview = analyzeIntent(q);
    var anchor = getResolvedAnchor(intentPreview.wantsNear);
    var timeCtx = getJapanTimeContext();
    var replyLang = detectReplyLang(q);
    var recentPickIds = getRecentPickedIds();

    state.messages.push({ role: 'user', text: q });
    state.loading = true;
    state.loadingSlow = false;
    renderMessages();
    scrollMessagesToBottom();

    // Ensure lazy regional restaurant detail chunks are hydrated so Concierge has descriptions/dishes/policies
    if (window.AsiaLuxuryDining && typeof window.AsiaLuxuryDining.ensureAllDiningDetails === 'function') {
      try {
        await Promise.race([
          window.AsiaLuxuryDining.ensureAllDiningDetails(),
          new Promise(function (resolve) { setTimeout(resolve, 1800); })
        ]);
      } catch (e) {}
    }

    var history = [];
    for (var i = Math.max(0, state.messages.length - 1 - MAX_HISTORY_TURNS); i < state.messages.length - 1; i++) {
      var m = state.messages[i];
      if (!m.error && m.text) {
        var hTurn = { role: m.role, text: m.text };
        if (m.role === 'assistant' && Array.isArray(m.picks) && m.picks.length > 0) {
          hTurn.picks = m.picks.map(function (pk) {
            var found = lookupVenue(pk.id, pk.type);
            return {
              id: pk.id,
              type: pk.type,
              name: found ? found.data.name : String(pk.id)
            };
          });
        }
        history.push(hTurn);
      }
    }

    var pre = selectCandidates(q, anchor, timeCtx, recentPickIds, replyLang);

    // Instant offline local match — zero wait when airplane mode / no signal
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      var offlineMsg = buildOfflineFallbackResponse(q, pre, anchor, timeCtx, replyLang, 'offline');
      state.messages.push(offlineMsg || { role: 'assistant', text: ct().errOffline, error: true, retryQuestion: q });
      state.loading = false;
      state.loadingSlow = false;
      renderMessages();
      scrollMessagesToBottom();
      return;
    }

    var requestBody = {
      question: q,
      lang: replyLang,
      history: history,
      context: {
        anchorType: anchor.type,
        anchorLabel: anchor.label,
        jstDay: timeCtx.jstDay,
        jstTime: timeCtx.jstTime,
        mealPeriod: timeCtx.mealPeriod,
        totalHotels: pre.totalHotels,
        totalRestaurants: pre.totalRestaurants,
        isFollowUp: pre.isFollowUp,
        wantsLiveStatus: pre.intent.wantsOpenNow || /online|live|status|check|營業|即時/i.test(q)
      },
      candidates: pre.candidates
    };

    var slowTimerId = setTimeout(function () {
      if (!state.loading) return;
      state.loadingSlow = true;
      var statusEl = document.querySelector('#concierge-messages .cg-thinking-text');
      if (statusEl) statusEl.textContent = ct().thinkingSlow;
    }, 8500);

    var payloadStr = JSON.stringify(requestBody);
    var endpointUrl = getEndpoint();
    var crossOrigin = isCrossOriginEndpoint(endpointUrl);
    var primaryTimeoutMs = crossOrigin ? 18000 : 45000;

    async function doConciergeFetch(timeoutMs) {
      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var tId = ctrl ? setTimeout(function () { ctrl.abort(); }, timeoutMs) : null;
      try {
        var fetchOpts = {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payloadStr
        };
        if (ctrl) fetchOpts.signal = ctrl.signal;
        var response = await fetch(endpointUrl, fetchOpts);
        if (tId) clearTimeout(tId);
        return response;
      } catch (e) {
        if (tId) clearTimeout(tId);
        throw e;
      }
    }

    try {
      var res;
      try {
        res = await doConciergeFetch(primaryTimeoutMs);
      } catch (firstErr) {
        // Auto-retry once on same-origin transient socket drops (e.g. iOS standalone app resuming from background).
        // Skip duplicate retry for cross-origin CORS/unreachable errors so offline/local fallback appears immediately.
        var isAbort = firstErr && firstErr.name === 'AbortError';
        var isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
        if (!crossOrigin && !isAbort && !isOffline) {
          await new Promise(function (resolve) { setTimeout(resolve, 500); });
          res = await doConciergeFetch(35000);
        } else {
          throw firstErr;
        }
      }

      var data = null;
      try {
        data = await res.json();
      } catch (parseErr) {
        data = null;
      }

      if (!res.ok) {
        var fallbackOnHttp = buildOfflineFallbackResponse(
          q, pre, anchor, timeCtx, replyLang,
          res.status === 429 || res.status === 504 ? 'timeout' : 'unreachable'
        );
        if (fallbackOnHttp) {
          state.messages.push(fallbackOnHttp);
        } else {
          var errMsg = (data && data.error) ? data.error : ct().errGeneric;
          state.messages.push({ role: 'assistant', text: errMsg, error: true, retryQuestion: q });
        }
      } else {
        state.messages.push({
          role: 'assistant',
          text: (data && data.answer) || ct().errGeneric,
          picks: Array.isArray(data && data.picks) ? data.picks : [],
          followUps: Array.isArray(data && data.followUps) ? data.followUps : [],
          sources: Array.isArray(data && data.sources) ? data.sources : [],
          liveWebChecked: Boolean(data && data.liveWebChecked),
          anchorSnapshot: anchor,
          timeCtx: timeCtx,
          askedOpenNow: pre.intent.wantsOpenNow
        });
      }
    } catch (err) {
      var reasonType = 'unreachable';
      if (err && err.name === 'AbortError') {
        reasonType = 'timeout';
      } else if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        reasonType = 'offline';
      }
      var localReply = buildOfflineFallbackResponse(q, pre, anchor, timeCtx, replyLang, reasonType);
      if (localReply) {
        state.messages.push(localReply);
      } else {
        var t = ct();
        var friendlyErr = reasonType === 'timeout' ? t.errTimeout : (reasonType === 'offline' ? t.errOffline : t.errNetwork);
        state.messages.push({ role: 'assistant', text: friendlyErr, error: true, retryQuestion: q });
      }
    } finally {
      clearTimeout(slowTimerId);
      state.loading = false;
      state.loadingSlow = false;
      renderMessages();
      scrollMessagesToBottom();
    }
  }

  // ── 8. RENDER UI ─────────────────────────────────────────────
  function renderAnchorBar() {
    var bar = document.getElementById('concierge-anchor-bar');
    if (!bar) return;

    var t = ct();
    var timeCtx = getJapanTimeContext();
    var baseHotel = getActiveBaseHotel();
    var resolved = getResolvedAnchor(false);
    var activeType = resolved.type;

    var hotelLabel = baseHotel
      ? (getLang() === 'zh-TW' && baseHotel.nameZh ? baseHotel.nameZh : baseHotel.name)
      : t.anchorHotel;
    if (hotelLabel.length > 11) hotelLabel = hotelLabel.slice(0, 10) + '…';

    var gpsText = state.locatingGps ? t.gpsLocating : t.anchorGps;

    bar.innerHTML =
      '<div class="cg-anchor-segs" role="group" aria-label="Search Area">' +
        '<button type="button" class="cg-anchor-btn' + (activeType === 'gps' ? ' active' : '') + '" data-cg-anchor="gps">' +
          '<i class="fas fa-location-crosshairs"></i><span>' + esc(gpsText) + '</span>' +
        '</button>' +
        '<button type="button" class="cg-anchor-btn' + (activeType === 'hotel' ? ' active' : '') + (!baseHotel ? ' is-muted' : '') + '" data-cg-anchor="hotel">' +
          '<i class="fas fa-hotel"></i><span>' + esc(hotelLabel) + '</span>' +
        '</button>' +
        '<button type="button" class="cg-anchor-btn' + (activeType === 'anywhere' ? ' active' : '') + '" data-cg-anchor="all">' +
          '<i class="fas fa-globe-asia"></i><span>' + esc(t.anchorAll) + '</span>' +
        '</button>' +
      '</div>' +
      '<div class="cg-clock-meta">' + esc(timeCtx.jstDay + ' ' + timeCtx.jstTime + ' ' + t.jstSuffix) + '</div>';

    bar.querySelectorAll('[data-cg-anchor]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-cg-anchor');
        if (mode === 'gps') activateGpsAnchor();
        else if (mode === 'hotel') activateHotelAnchor();
        else {
          state.anchorMode = 'all';
          renderAnchorBar();
        }
      });
    });
  }

  function buildVenueCardHTML(pick, anchorSnapshot, timeCtx) {
    var found = lookupVenue(pick.id, pick.type);
    if (!found) return '';

    var kind = found.kind;
    var v = found.data;
    var lang = getLang();
    var t = ct();

    var title = lang === 'zh-TW' && v.nameZh ? v.nameZh : v.name;
    var place = kind === 'restaurant'
      ? ((lang === 'zh-TW' && v.neighborhood_zh ? v.neighborhood_zh : v.neighborhood) || (lang === 'zh-TW' && v.prefecture_zh ? v.prefecture_zh : v.prefecture) || v.city || '')
      : ((lang === 'zh-TW' && v.cityZh ? v.cityZh : v.city) || v.country || '');

    var metaParts = [];
    if (place) metaParts.push(place);

    if (kind === 'restaurant') {
      var cuisine = lang === 'zh-TW' && v.cuisine_zh ? v.cuisine_zh : (v.cuisine_type || '');
      if (cuisine) metaParts.push(cuisine);
      if (v.dietary_tier === 'vegan') metaParts.push(lang === 'zh-TW' ? '純素友善' : 'Vegan');
      else if (v.dietary_tier === 'vegetarian') metaParts.push(lang === 'zh-TW' ? '蔬食菜單' : 'Vegetarian');
      else if (v.dietary_tier === 'veg-on-request') metaParts.push(lang === 'zh-TW' ? '預約可客製素食' : 'Veg on Request');
      var bk = formatBookingLabel(v.booking_difficulty);
      if (bk) metaParts.push(bk);
      if (timeCtx) {
        var st = evaluateOpenToday(v, timeCtx.jstDay);
        if (st === 'open') metaParts.push(t.openToday);
        else if (st === 'closed') metaParts.push(t.closedToday);
      }
    } else {
      if (v.michelinKeys) metaParts.push(v.michelinKeys + ' Michelin Key' + (v.michelinKeys > 1 ? 's' : ''));
      if (v.privateOnsen) metaParts.push(lang === 'zh-TW' ? '私人溫泉' : 'Private Onsen');
      if (Array.isArray(v.programs) && v.programs.indexOf('amex-fhr') !== -1) metaParts.push('Amex FHR');
    }

    var distText = formatDistSnippet(v, anchorSnapshot);
    if (distText) metaParts.push(distText);

    var dotClass = kind === 'restaurant' ? 'is-dining' : 'is-hotel';
    var mapsUrl = buildGoogleMapsUrl(kind, v);

    return (
      '<article class="cg-pick-card" data-cg-open-id="' + v.id + '" data-cg-kind="' + kind + '">' +
        '<div class="cg-pick-head">' +
          '<div class="cg-pick-title-wrap">' +
            '<span class="cg-pick-dot ' + dotClass + '" aria-hidden="true"></span>' +
            '<h4 class="cg-pick-name">' + esc(title) + '</h4>' +
          '</div>' +
          (pick.highlightTag ? '<span class="cg-pick-kicker">' + esc(pick.highlightTag) + '</span>' : '') +
        '</div>' +
        '<div class="cg-pick-meta">' + esc(metaParts.join(' · ')) + '</div>' +
        (pick.reason ? '<p class="cg-pick-reason">' + esc(pick.reason) + '</p>' : '') +
        '<div class="cg-pick-actions">' +
          '<button type="button" class="cg-card-btn cg-btn-map" data-cg-fly="' + v.id + '" title="' + esc(t.mapBtn) + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<circle cx="12" cy="12" r="5.5"></circle>' +
              '<circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"></circle>' +
              '<line x1="12" y1="2.5" x2="12" y2="5.5"></line>' +
              '<line x1="12" y1="18.5" x2="12" y2="21.5"></line>' +
              '<line x1="2.5" y1="12" x2="5.5" y2="12"></line>' +
              '<line x1="18.5" y1="12" x2="21.5" y2="12"></line>' +
            '</svg>' +
            '<span>' + esc(t.mapBtn) + '</span>' +
          '</button>' +
          '<button type="button" class="cg-card-btn" data-cg-detail="' + v.id + '" data-cg-kind="' + kind + '">' +
            '<i class="fas fa-book-open"></i><span>' + esc(t.detailsBtn) + '</span>' +
          '</button>' +
          '<a class="cg-card-btn" href="' + esc(mapsUrl) + '" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();">' +
            '<i class="fas fa-diamond-turn-right"></i><span>' + esc(t.mapsBtn) + '</span>' +
          '</a>' +
        '</div>' +
      '</article>'
    );
  }

  function renderMessages() {
    var body = document.getElementById('concierge-messages');
    var resetBtn = document.getElementById('concierge-reset-btn');
    if (!body) return;

    var t = ct();
    if (resetBtn) {
      resetBtn.style.display = state.messages.length > 0 ? 'inline-flex' : 'none';
    }

    if (state.messages.length === 0 && !state.loading) {
      var startersHtml = t.starters.map(function (prompt) {
        return (
          '<button type="button" class="cg-starter-btn" data-cg-prompt="' + esc(prompt) + '">' +
            '<span>' + esc(prompt) + '</span>' +
            '<i class="fas fa-arrow-up-right" aria-hidden="true"></i>' +
          '</button>'
        );
      }).join('');

      body.innerHTML =
        '<div class="cg-welcome">' +
          '<h3 class="cg-welcome-title">' + esc(t.welcomeTitle) + '</h3>' +
          '<p class="cg-welcome-desc">' + esc(t.welcomeDesc) + '</p>' +
          '<div class="cg-starter-list">' + startersHtml + '</div>' +
        '</div>';

      body.querySelectorAll('[data-cg-prompt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          sendQuestion(btn.getAttribute('data-cg-prompt'));
        });
      });
      return;
    }

    var html = '';
    for (var i = 0; i < state.messages.length; i++) {
      var msg = state.messages[i];
      if (msg.role === 'user') {
        html += '<div class="cg-msg cg-msg-user"><div class="cg-bubble-user">' + esc(msg.text) + '</div></div>';
      } else {
        html += '<div class="cg-msg cg-msg-ai' + (msg.error ? ' is-error' : '') + (msg.localFallback ? ' is-local' : '') + '">';
        if (msg.localFallback) {
          html +=
            '<div class="cg-fallback-bar">' +
              '<span class="cg-fallback-badge"><i class="fas fa-compass" aria-hidden="true"></i><span>' + esc(t.localModeBadge) + '</span></span>' +
              (msg.retryQuestion && i === state.messages.length - 1 && !state.loading
                ? '<button type="button" class="cg-retry-btn cg-retry-inline" data-cg-retry="' + esc(msg.retryQuestion) + '">' +
                    '<i class="fas fa-rotate-right" aria-hidden="true"></i><span>' + esc(t.retryAiBtn) + '</span>' +
                  '</button>'
                : '') +
            '</div>';
        }
        html += '<div class="cg-bubble-ai">' + esc(msg.text) + '</div>';
        if (msg.error && msg.retryQuestion && i === state.messages.length - 1 && !state.loading) {
          html +=
            '<div class="cg-error-actions">' +
              '<button type="button" class="cg-retry-btn" data-cg-retry="' + esc(msg.retryQuestion) + '">' +
                '<i class="fas fa-rotate-right" aria-hidden="true"></i><span>' + esc(t.retryBtn) + '</span>' +
              '</button>' +
            '</div>';
        }

        if (Array.isArray(msg.picks) && msg.picks.length > 0) {
          html += '<div class="cg-picks-list">';
          for (var p = 0; p < msg.picks.length; p++) {
            html += buildVenueCardHTML(msg.picks[p], msg.anchorSnapshot, msg.timeCtx);
          }
          html += '</div>';
          if (Array.isArray(msg.sources) && msg.sources.length > 0) {
            html += '<div class="cg-sources">';
            for (var s = 0; s < msg.sources.length; s++) {
              var src = msg.sources[s];
              if (src && src.url && /^https?:\/\//i.test(src.url)) {
                html += '<a class="cg-source-link" href="' + esc(src.url) + '" target="_blank" rel="noopener noreferrer">' + esc(src.title || src.url) + '</a>';
              }
            }
            html += '</div>';
          } else if (msg.askedOpenNow) {
            html += '<div class="cg-disclaimer">' + esc(t.hoursDisclaimer) + '</div>';
          }
        }

        // Only show follow-up suggestions on the latest assistant message
        var isLast = i === state.messages.length - 1 && !state.loading;
        if (isLast && Array.isArray(msg.followUps) && msg.followUps.length > 0) {
          html += '<div class="cg-followups">';
          for (var f = 0; f < msg.followUps.length; f++) {
            html +=
              '<button type="button" class="cg-followup-btn" data-cg-prompt="' + esc(msg.followUps[f]) + '">' +
                esc(msg.followUps[f]) +
              '</button>';
          }
          html += '</div>';
        }
        html += '</div>';
      }
    }

    if (state.loading) {
      html +=
        '<div class="cg-msg cg-msg-ai">' +
          '<div class="cg-thinking">' +
            '<span class="cg-spinner" aria-hidden="true"></span>' +
            '<span class="cg-thinking-text">' + esc(state.loadingSlow ? t.thinkingSlow : t.thinking) + '</span>' +
          '</div>' +
        '</div>';
    }

    body.innerHTML = html;

    // Wire Retry buttons on error or local-fallback bubbles (replace trailing turn cleanly)
    body.querySelectorAll('[data-cg-retry]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var retryQ = btn.getAttribute('data-cg-retry');
        if (!retryQ || state.loading) return;
        var lastMsg = state.messages[state.messages.length - 1];
        if (state.messages.length >= 2 && (lastMsg.error || lastMsg.localFallback) && state.messages[state.messages.length - 2].role === 'user') {
          state.messages.splice(state.messages.length - 2, 2);
        }
        sendQuestion(retryQ);
      });
    });

    // Wire follow-up buttons
    body.querySelectorAll('[data-cg-prompt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sendQuestion(btn.getAttribute('data-cg-prompt'));
      });
    });

    // Wire Fly-to-Map buttons
    body.querySelectorAll('[data-cg-fly]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var id = parseInt(btn.getAttribute('data-cg-fly'), 10);
        if (!id) return;
        if (window.innerWidth <= 768) closeDrawer();
        if (typeof window.flyToVenueOnMap === 'function') {
          window.flyToVenueOnMap(id);
        }
      });
    });

    // Wire Details buttons & card tap (Detail panel sits at z-index 2001 above Concierge 1950,
    // so closing Details brings the traveler right back to their Trip Concierge conversation)
    function handleOpenVenue(id, kind) {
      if (!id) return;
      if ((kind === 'restaurant' || id >= 10001) && window.AsiaLuxuryDining && typeof window.AsiaLuxuryDining.openRestaurantDetail === 'function') {
        window.AsiaLuxuryDining.openRestaurantDetail(id);
      } else if (typeof openDetail === 'function') {
        openDetail(id);
      }
    }

    body.querySelectorAll('[data-cg-detail]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        handleOpenVenue(parseInt(btn.getAttribute('data-cg-detail'), 10), btn.getAttribute('data-cg-kind'));
      });
    });

    body.querySelectorAll('[data-cg-open-id]').forEach(function (card) {
      card.addEventListener('click', function () {
        handleOpenVenue(parseInt(card.getAttribute('data-cg-open-id'), 10), card.getAttribute('data-cg-kind'));
      });
    });
  }

  function scrollMessagesToBottom() {
    var body = document.getElementById('concierge-messages');
    if (!body) return;
    requestAnimationFrame(function () {
      body.scrollTop = body.scrollHeight;
    });
  }

  function refreshStaticCopy() {
    var t = ct();
    var fab = document.getElementById('concierge-fab');
    if (fab) {
      fab.title = t.fabTitle;
      fab.setAttribute('aria-label', t.fabTitle);
      var fabSpan = fab.querySelector('span');
      if (fabSpan) fabSpan.textContent = t.fabLabel;
    }
    var titleEl = document.getElementById('concierge-title');
    if (titleEl) titleEl.textContent = t.title;
    var subEl = document.getElementById('concierge-subtitle');
    if (subEl) subEl.textContent = t.subtitle;
    var resetBtn = document.getElementById('concierge-reset-btn');
    if (resetBtn) {
      resetBtn.title = t.newChat;
      resetBtn.setAttribute('aria-label', t.newChat);
    }
    var closeBtn = document.getElementById('concierge-close-btn');
    if (closeBtn) {
      closeBtn.title = t.close;
      closeBtn.setAttribute('aria-label', t.close);
    }
    var inputEl = document.getElementById('concierge-input');
    if (inputEl) inputEl.placeholder = t.inputPlaceholder;
    var sendBtn = document.getElementById('concierge-send-btn');
    if (sendBtn) {
      sendBtn.title = t.sendLabel;
      sendBtn.setAttribute('aria-label', t.sendLabel);
    }

    renderAnchorBar();
    renderMessages();
  }

  // ── 9. OPEN / CLOSE DRAWER ───────────────────────────────────
  function openDrawer() {
    var drawer = document.getElementById('concierge-drawer');
    var backdrop = document.getElementById('concierge-backdrop');
    if (!drawer) return;
    state.open = true;
    refreshStaticCopy();
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    if (backdrop) backdrop.classList.add('open');
    document.body.classList.add('concierge-open');

    // Proactively warm regional dining detail chunks in background while user reads prompts
    if (window.AsiaLuxuryDining && typeof window.AsiaLuxuryDining.ensureAllDiningDetails === 'function') {
      window.AsiaLuxuryDining.ensureAllDiningDetails();
    }

    // Focus input only on desktop so mobile keyboard doesn't jump over starter prompts
    if (window.innerWidth > 768) {
      var inputEl = document.getElementById('concierge-input');
      if (inputEl) setTimeout(function () { inputEl.focus(); }, 180);
    }
  }

  function closeDrawer() {
    var drawer = document.getElementById('concierge-drawer');
    var backdrop = document.getElementById('concierge-backdrop');
    state.open = false;
    if (drawer) {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
    }
    if (backdrop) backdrop.classList.remove('open');
    document.body.classList.remove('concierge-open');
  }

  function toggleDrawer() {
    if (state.open) closeDrawer();
    else openDrawer();
  }

  function resetChat() {
    if (state.loading) return;
    state.messages = [];
    renderMessages();
  }

  // ── 10. INITIALIZATION ───────────────────────────────────────
  function initConcierge() {
    var fab = document.getElementById('concierge-fab');
    var closeBtn = document.getElementById('concierge-close-btn');
    var resetBtn = document.getElementById('concierge-reset-btn');
    var backdrop = document.getElementById('concierge-backdrop');
    var form = document.getElementById('concierge-form');
    var inputEl = document.getElementById('concierge-input');

    if (fab) fab.addEventListener('click', toggleDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (resetBtn) resetBtn.addEventListener('click', resetChat);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (inputEl) sendQuestion(inputEl.value);
      });
    }

    if (inputEl) {
      inputEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          sendQuestion(inputEl.value);
        }
      });
      inputEl.addEventListener('input', function () {
        inputEl.style.height = 'auto';
        inputEl.style.height = Math.min(inputEl.scrollHeight, 96) + 'px';
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && state.open) {
        var detailEl = document.getElementById('detail-panel');
        if (detailEl && detailEl.classList.contains('open')) return;
        closeDrawer();
      }
    });

    var queryEndpoint = readQueryEndpointOverride();
    if (queryEndpoint) {
      state.endpointOverride = queryEndpoint;
    }

    refreshStaticCopy();
  }

  window.AsiaLuxuryConcierge = {
    open: openDrawer,
    close: closeDrawer,
    toggle: toggleDrawer,
    refreshLanguage: refreshStaticCopy,
    setEndpoint: function (url) { state.endpointOverride = sanitizeEndpointUrl(url); },
    getEndpoint: getEndpoint
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initConcierge);
  } else {
    initConcierge();
  }
})();
