// src/store/appStateStore.ts
import { create } from 'zustand';

export type DeviceType = 'mobile' | 'tablet' | 'desktop';
export type BrowserName =
  | 'chrome'
  | 'safari'
  | 'firefox'
  | 'edge'
  | 'opera'
  | 'samsung'
  | 'yandex'
  | 'unknown';
export type OsName = 'ios' | 'android' | 'windows' | 'macos' | 'linux' | 'unknown';
export type DisplayMode = 'standalone' | 'browser';

interface BrowserInfo {
  name: BrowserName;
  version: string | null;
}

interface AppState {
  isInstalled: boolean;
  displayMode: DisplayMode;
  deviceType: DeviceType;
  browser: BrowserInfo;
  os: OsName;
  isOnline: boolean;

  // actions
  setOnline: (v: boolean) => void;
  syncDisplayMode: () => void;
  init: () => () => void; // возвращает cleanup
}

// ---------- helpers ----------

const detectOs = (ua: string): OsName => {
  if (/iphone|ipad|ipod/i.test(ua)) return 'ios';
  if (/android/i.test(ua)) return 'android';
  if (/windows/i.test(ua)) return 'windows';
  if (/mac os x|macintosh/i.test(ua)) return 'macos';
  if (/linux/i.test(ua)) return 'linux';
  return 'unknown';
};

const detectBrowser = (ua: string): BrowserInfo => {
  // Порядок важен: Edge/Opera/Samsung/Yandex содержат в UA "Chrome" и "Safari"
  const rules: Array<{ name: BrowserName; re: RegExp }> = [
    { name: 'edge', re: /Edg(?:e|A|iOS)?\/([\d.]+)/i },
    { name: 'opera', re: /OPR\/([\d.]+)/i },
    { name: 'samsung', re: /SamsungBrowser\/([\d.]+)/i },
    { name: 'yandex', re: /YaBrowser\/([\d.]+)/i },
    { name: 'firefox', re: /Firefox\/([\d.]+)/i },
    { name: 'chrome', re: /Chrome\/([\d.]+)/i },
    { name: 'safari', re: /Version\/([\d.]+).*Safari/i },
  ];
  for (const { name, re } of rules) {
    const m = ua.match(re);
    if (m) return { name, version: m[1] ?? null };
  }
  return { name: 'unknown', version: null };
};

const detectDeviceType = (ua: string): DeviceType => {
  if (/ipad|tablet|playbook|silk/i.test(ua)) return 'tablet';
  if (/iphone|ipod/i.test(ua)) return 'mobile';
  if (/android/i.test(ua)) {
    // Android без "Mobile" в UA — обычно планшет
    return /mobile/i.test(ua) ? 'mobile' : 'tablet';
  }
  if (/mobi/i.test(ua)) return 'mobile';
  return 'desktop';
};

const detectStandalone = (): boolean => {
  if (typeof window === 'undefined') return false;
  const mqStandalone = window.matchMedia('(display-mode: standalone)').matches;
  // iOS Safari
  const iosStandalone =
    // @ts-expect-error — есть только в Safari iOS
    window.navigator.standalone === true;
  return mqStandalone || iosStandalone;
};

const detectOnline = (): boolean =>
  typeof navigator !== 'undefined' ? navigator.onLine : true;

// ---------- store ----------

export const useAppStateStore = create<AppState>((set, get) => {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const initialBrowser = detectBrowser(ua);
  const initialOs = detectOs(ua);
  const initialDevice = detectDeviceType(ua);
  const initialStandalone = detectStandalone();

  return {
    isInstalled: initialStandalone,
    displayMode: initialStandalone ? 'standalone' : 'browser',
    deviceType: initialDevice,
    browser: initialBrowser,
    os: initialOs,
    isOnline: detectOnline(),

    setOnline: (v) => set({ isOnline: v }),

    syncDisplayMode: () => {
      const standalone = detectStandalone();
      set({
        isInstalled: standalone,
        displayMode: standalone ? 'standalone' : 'browser',
      });
    },

    init: () => {
      if (typeof window === 'undefined') return () => {};

      const onOnline = () => set({ isOnline: true });
      const onOffline = () => set({ isOnline: false });
      const onVisibility = () => {
        // При возврате на вкладку имеет смысл перепроверить режим отображения
        get().syncDisplayMode();
      };

      window.addEventListener('online', onOnline);
      window.addEventListener('offline', onOffline);
      document.addEventListener('visibilitychange', onVisibility);

      // matchMedia для display-mode: standalone
      const mq = window.matchMedia('(display-mode: standalone)');
      const onMqChange = () => get().syncDisplayMode();
      // Safari < 14 не поддерживает addEventListener на MediaQueryList
      if ('addEventListener' in mq) {
        mq.addEventListener('change', onMqChange);
      } else {
        // @ts-expect-error legacy API
        mq.addListener(onMqChange);
      }

      // Сразу синхронизируем на случай, если состояние изменилось до init
      get().syncDisplayMode();
      set({ isOnline: detectOnline() });

      return () => {
        window.removeEventListener('online', onOnline);
        window.removeEventListener('offline', onOffline);
        document.removeEventListener('visibilitychange', onVisibility);
        if ('removeEventListener' in mq) {
          mq.removeEventListener('change', onMqChange);
        } else {
          // @ts-expect-error legacy API
          mq.removeListener(onMqChange);
        }
      };
    },
  };
});

// Удобные селекторы (чтобы не тащить весь стор в компоненты)
export const selectIsInstalled = (s: AppState) => s.isInstalled;
export const selectIsOnline = (s: AppState) => s.isOnline;
export const selectDeviceType = (s: AppState) => s.deviceType;
export const selectBrowser = (s: AppState) => s.browser;
export const selectOs = (s: AppState) => s.os;
export const selectDisplayMode = (s: AppState) => s.displayMode;