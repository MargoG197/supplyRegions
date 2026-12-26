// src/features/install-banner/InstallAppBanner.tsx
import { useEffect, useState, useCallback } from "react";
import {
  selectIsInstalled,
  selectIsOnline,
  useAppStateStore,
} from "@/app/stores/appStateStore";
import { InfoBoxPortal } from "@/shared/ui/InfoBoxPortal";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

type NavigatorWithInstall = Navigator & {
  install?: () => Promise<void>;
};

const DISMISS_KEY = "install-banner-dismissed";
const DISMISS_TTL = 30 * 24 * 60 * 60 * 1000; // 30 дней

// ---------- Логирование ----------
const LOG_PREFIX = "[InstallAppBanner]";
const log = (...args: unknown[]) => console.info(LOG_PREFIX, ...args);
const warn = (...args: unknown[]) => console.warn(LOG_PREFIX, ...args);
const error = (...args: unknown[]) => console.error(LOG_PREFIX, ...args);

// ---------- Dismiss ----------
const isDismissed = () => {
  try {
    const raw = localStorage.getItem(DISMISS_KEY);
    if (!raw) return false;
    const ts = Number(raw);
    if (Number.isNaN(ts)) return raw === "1";
    return Date.now() - ts < DISMISS_TTL;
  } catch (e) {
    warn("isDismissed: ошибка localStorage", e);
    return false;
  }
};

const setDismissed = () => {
  try {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
    log("Баннер закрыт пользователем, сохранён timestamp");
  } catch (e) {
    warn("setDismissed: ошибка localStorage", e);
  }
};

// ---------- Определение платформы ----------
type ManualPlatform = "ios" | "safari-desktop" | "firefox" | "yandex" | null;

const getManualInstallPlatform = (): ManualPlatform => {
  if (typeof navigator === "undefined") return null;

  const ua = navigator.userAgent;
  const platform = navigator.platform;
  const maxTouchPoints = navigator.maxTouchPoints;

  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (platform === "MacIntel" && maxTouchPoints > 1);

  const isYandex = /YaBrowser/i.test(ua);
  const isChromium = /Chrome|CriOS|Chromium|Edg|OPR/i.test(ua);
  const isFirefox = /Firefox|FxiOS/i.test(ua);
  const isSafariDesktop =
    /Safari/i.test(ua) && !isChromium && !isFirefox && !isYandex;

  let result: ManualPlatform = null;
  if (isIOS) result = "ios";
  else if (isSafariDesktop) result = "safari-desktop";
  else if (isFirefox) result = "firefox";
  else if (isYandex) result = "yandex";

  log("Определение платформы", {
    ua,
    platform,
    maxTouchPoints,
    flags: { isIOS, isYandex, isChromium, isFirefox, isSafariDesktop },
    result,
  });

  return result;
};

export const InstallAppBanner = () => {
  const isInstalled = useAppStateStore(selectIsInstalled);
  const isOnline = useAppStateStore(selectIsOnline);

  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [closed, setClosed] = useState(isDismissed);

  const manualPlatform = getManualInstallPlatform();
  const nav = navigator as NavigatorWithInstall;
  const hasNativeInstall = typeof nav.install === "function";

  // Логируем начальное состояние
  log("Рендер", {
    isInstalled,
    isOnline,
    closed,
    manualPlatform,
    hasNativeInstall,
    hasDeferredPrompt: deferredPrompt !== null,
  });

  // Ловим beforeinstallprompt (Chromium)
  useEffect(() => {
    log("Подписка на beforeinstallprompt");
    const handler = (e: Event) => {
      log("СОБЫТИЕ beforeinstallprompt поймано!", e);
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => {
      log("Отписка от beforeinstallprompt");
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  // Ловим appinstalled
  useEffect(() => {
    const onInstalled = (e: Event) => {
      log("СОБЫТИЕ appinstalled", e);
      setClosed(true);
      setDeferredPrompt(null);
    };
    window.addEventListener("appinstalled", onInstalled);
    return () => window.removeEventListener("appinstalled", onInstalled);
  }, []);

  // Ловим display-mode: standalone (уже установлено и запущено как приложение)
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mql = window.matchMedia("(display-mode: standalone)");
    log("display-mode standalone:", mql.matches);
    const onChange = (e: MediaQueryListEvent) => {
      log("display-mode изменился:", e.matches);
    };
    mql.addEventListener?.("change", onChange);
    return () => mql.removeEventListener?.("change", onChange);
  }, []);

  const canInstallProgrammatically =
    deferredPrompt !== null || hasNativeInstall;

  const show =
    !isInstalled &&
    isOnline &&
    !closed &&
    (canInstallProgrammatically || manualPlatform !== null);

  log("Решение о показе", {
    isInstalled,
    isOnline,
    closed,
    canInstallProgrammatically,
    manualPlatform,
    show,
  });

  const handleInstall = useCallback(async () => {
    log("handleInstall: старт", {
      hasDeferredPrompt: deferredPrompt !== null,
      hasNativeInstall,
      manualPlatform,
    });

    // 1. Chromium: beforeinstallprompt
    if (deferredPrompt) {
      log("handleInstall: ветка 1 — beforeinstallprompt");
      try {
        await deferredPrompt.prompt();
        log("handleInstall: prompt() вызван");
        const choice = await Promise.race([
          deferredPrompt.userChoice,
          new Promise<{ outcome: "dismissed" }>((resolve) =>
            setTimeout(() => {
              warn(
                "handleInstall: userChoice не ответил за 10с, считаем dismissed",
              );
              resolve({ outcome: "dismissed" });
            }, 10000),
          ),
        ]);
        log("handleInstall: userChoice =", choice);
        if (choice.outcome === "accepted") {
          setClosed(true);
        }
        setDeferredPrompt(null);
      } catch (e) {
        error("handleInstall: ошибка prompt()", e);
      }
      return;
    }

    // 2. Экспериментальный navigator.install()
    if (hasNativeInstall && nav.install) {
      log("handleInstall: ветка 2 — navigator.install()");
      try {
        await nav.install();
        log("handleInstall: navigator.install() успешно");
        setClosed(true);
        return;
      } catch (e) {
        warn("handleInstall: navigator.install() отклонён/ошибка", e);
      }
    }

    // 3. Ручная установка
    log(
      "handleInstall: ветка 3 — ручная установка, платформа =",
      manualPlatform,
    );
    // showManualInstallModal(manualPlatform);
  }, [deferredPrompt, hasNativeInstall, manualPlatform, nav]);

  const handleClose = () => {
    log("handleClose: пользователь закрыл баннер");
    setClosed(true);
    setDismissed();
  };

  if (!show) {
    log("Баннер не рендерится (show=false)");
    return null;
  }

  const actionLabel = canInstallProgrammatically
  ? "Установить"
  : manualPlatform === "ios"
  ? "Поделиться → На экран «Домой»"
  : manualPlatform === "safari-desktop"
  ? "Файл → Добавить на панель Dock"
  : manualPlatform === "firefox"
  ? "Значок веб-приложения в адресной строке"
  : manualPlatform === "yandex"
  ? "Меню → Установить как приложение"
  : "";
  
  const subtitle = "Открывайте его в одно касание";

  log("Рендер баннера", { actionLabel, subtitle });

  return (
    <InfoBoxPortal
      variant="green"
      title="Установите приложение для быстрого доступа"
      subtitle={subtitle}
      actionLabel={actionLabel}
      onAction={handleInstall}
      onClose={handleClose}
    />
  );
};
