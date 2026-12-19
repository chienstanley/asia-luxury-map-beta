import { registerSW } from 'virtual:pwa-register';

interface OfflinePackMeta {
  savedAt: string;
  diningRegions: number;
  hotelGuides: number;
  version: string;
}

interface OfflinePackProgress {
  completed: number;
  total: number;
}

interface AsiaLuxuryPWAAPI {
  isOnline: () => boolean;
  isSwReady: () => boolean;
  getOfflinePackMeta: () => OfflinePackMeta | null;
  cacheOfflineTripPack: (
    onProgress?: (progress: OfflinePackProgress) => void
  ) => Promise<OfflinePackMeta>;
  syncOfflineBanner: () => void;
}

declare global {
  interface Window {
    AsiaLuxuryPWA?: AsiaLuxuryPWAAPI;
    AsiaLuxuryDining?: {
      state?: {
        baseHotelIds?: number[];
      };
      getDetailRegions?: () => string[];
      getDiningDataVersion?: () => string;
      ensureAllDiningDetails?: () => Promise<unknown>;
    };
    state?: {
      shortlist?: number[];
    };
    LANG?: string;
    showToast?: (msg: string) => void;
  }
}

const OFFLINE_PACK_STORAGE_KEY = 'asia-luxury-offline-pack-v1';
let swReady = false;
let isOnlineState = typeof navigator !== 'undefined' ? navigator.onLine : true;

try {
  registerSW({
    immediate: true,
    onRegisteredSW() {
      swReady = true;
    },
    onOfflineReady() {
      swReady = true;
    },
    onRegisterError() {
      // Non-fatal in restricted iframe / private browsing contexts
    },
  });
} catch {
  // Service workers unavailable in this browser context
}

function getLang(): 'en' | 'zh-TW' {
  if (typeof window !== 'undefined' && window.LANG === 'zh-TW') return 'zh-TW';
  try {
    if (localStorage.getItem('asia-luxury-lang') === 'zh-TW') return 'zh-TW';
  } catch {
    // ignore
  }
  return 'en';
}

function getOfflinePackMeta(): OfflinePackMeta | null {
  try {
    const raw = localStorage.getItem(OFFLINE_PACK_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<OfflinePackMeta>;
    if (parsed && typeof parsed.savedAt === 'string') {
      return {
        savedAt: parsed.savedAt,
        diningRegions: Number(parsed.diningRegions) || 0,
        hotelGuides: Number(parsed.hotelGuides) || 0,
        version: String(parsed.version || ''),
      };
    }
  } catch {
    // ignore corrupted cache metadata
  }
  return null;
}

function syncOfflineBanner() {
  const banner = document.getElementById('offline-status-banner');
  if (!banner) return;

  if (isOnlineState) {
    banner.style.display = 'none';
    banner.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-offline-mode');
    return;
  }

  const isZh = getLang() === 'zh-TW';
  const textEl = banner.querySelector('.offline-status-text');
  if (textEl) {
    textEl.textContent = isZh
      ? '離線模式 · 已載入飯店、餐廳與計程車卡'
      : 'Offline Mode · Hotels, Dining & Taxi Cards ready';
  }
  banner.style.display = 'inline-flex';
  banner.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-offline-mode');
}

function handleConnectivityChange(nextOnline: boolean) {
  const wasOnline = isOnlineState;
  isOnlineState = nextOnline;
  syncOfflineBanner();
  window.dispatchEvent(
    new CustomEvent('asia-luxury-online-change', { detail: { online: nextOnline } })
  );
  if (!wasOnline && nextOnline && typeof window.showToast === 'function') {
    window.showToast(
      getLang() === 'zh-TW' ? '網路已恢復連線' : 'Back online'
    );
  }
}

window.addEventListener('online', () => handleConnectivityChange(true));
window.addEventListener('offline', () => handleConnectivityChange(false));

async function cacheOfflineTripPack(
  onProgress?: (progress: OfflinePackProgress) => void
): Promise<OfflinePackMeta> {
  const diningApi = window.AsiaLuxuryDining;
  const version =
    diningApi && typeof diningApi.getDiningDataVersion === 'function'
      ? diningApi.getDiningDataVersion()
      : '20261219c';
  const regions =
    diningApi && typeof diningApi.getDetailRegions === 'function'
      ? diningApi.getDetailRegions()
      : [
          'japan-tokyo',
          'japan-kyoto',
          'japan-osaka',
          'japan-other',
          'japan-kyushu',
          'japan-hokkaido',
          'japan-hakone',
          'japan-okinawa',
        ];

  // Collect Base Hotels + Shortlisted Hotels to pre-cache their seasonal guides
  const hotelIdSet = new Set<number>();
  const baseIds = diningApi?.state?.baseHotelIds || [];
  baseIds.forEach((id) => {
    if (typeof id === 'number' && id >= 1 && id <= 9999) hotelIdSet.add(id);
  });
  const shortlistIds = window.state?.shortlist || [];
  shortlistIds.forEach((id) => {
    if (typeof id === 'number' && id >= 1 && id <= 9999) hotelIdSet.add(id);
  });

  const hotelIds = Array.from(hotelIdSet).slice(0, 30);
  const lang = getLang();
  const guideFolder = lang === 'zh-TW' ? 'guides-zh' : 'guides';

  const urls: string[] = [
    `./dining/japan-index.json?v=${encodeURIComponent(version)}`,
    './seasonal/index.json',
    ...regions.map(
      (reg) => `./dining/details/${encodeURIComponent(reg)}.json?v=${encodeURIComponent(version)}`
    ),
    ...hotelIds.map((hid) => `./seasonal/${guideFolder}/${hid}.json`),
  ];

  const total = urls.length;
  let completed = 0;
  let cachedRegions = 0;
  let cachedGuides = 0;

  // Fetch sequentially in small batches of 4 to stay friendly to mobile Safari
  const batchSize = 4;
  for (let i = 0; i < urls.length; i += batchSize) {
    const slice = urls.slice(i, i + batchSize);
    await Promise.all(
      slice.map(async (url) => {
        try {
          const res = await fetch(url, { cache: 'default' });
          if (res.ok) {
            if (url.includes('/dining/details/')) cachedRegions++;
            if (url.includes('/seasonal/guides')) cachedGuides++;
          }
        } catch {
          // Ignore individual failures so partial packs still succeed
        } finally {
          completed++;
          if (onProgress) onProgress({ completed, total });
        }
      })
    );
  }

  // Also hydrate in-memory dining details so active session benefits immediately
  if (diningApi && typeof diningApi.ensureAllDiningDetails === 'function') {
    try {
      await diningApi.ensureAllDiningDetails();
    } catch {
      // ignore
    }
  }

  const meta: OfflinePackMeta = {
    savedAt: new Date().toISOString(),
    diningRegions: cachedRegions,
    hotelGuides: cachedGuides,
    version,
  };
  try {
    localStorage.setItem(OFFLINE_PACK_STORAGE_KEY, JSON.stringify(meta));
  } catch {
    // ignore storage quota errors
  }

  window.dispatchEvent(new CustomEvent('asia-luxury-offline-pack-updated', { detail: meta }));
  return meta;
}

window.AsiaLuxuryPWA = {
  isOnline: () => isOnlineState,
  isSwReady: () => swReady,
  getOfflinePackMeta,
  cacheOfflineTripPack,
  syncOfflineBanner,
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', syncOfflineBanner);
} else {
  syncOfflineBanner();
}
