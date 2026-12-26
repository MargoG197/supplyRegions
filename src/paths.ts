// src/paths.ts

export const PATHS = {
  // Корень
  ROOT: "/",

  AUTH: {
  SET_PASSWORD: "/auth/set-password",
  RESET_PASSWORD: "/auth/reset-password",
  },
  
  LOGIN: "/login",
  REINSTATE_PASSWORD: "/reinstate-password",

  // Куратор
  CURATOR: {
    ROOT: "/curator",
    MAIN: "/curator/main",
  },
  PROFILE: "/profile",

  // Отчеты
  REPORTS: {
    ROOT: "/reports",

    // Списки отчетов
    WITHDRAWALS: "/reports/withdrawals",
    WRITES_OFF: "/reports/writes-off",
    DISTRIBUTIONS: "/reports/distributions",

    // Старые пути (если они ведут на отдельные страницы)
    WITHDRAWAL: "/withdrawal",
    WRITE_OFF: "/write-off",
    DISTRIBUTION: "/distribution",
    DISTRIBUTION_REPORT: "/distribution-report",
    INFO_LETTER_REPORT: "/info-letter-report",
    // Детали карточек
    WITHDRAWAL_DETAIL: (id: string | number) => `/withdrawal/${id}`,
    WRITE_OFF_DETAIL: (id: string | number) => `/write-off/${id}`,
    INFO_LETTER_DETAIL: (id: string | number) => `/info-letter/${id}`,
    DISTRIBUTION_DETAIL: (id: string | number) => `/distribution/${id}`,
  },

  // Заявки
  REQUESTS: "/requests",
  REQUEST_DETAIL: (id: string) => `/requests/${id}`,

  // QR
  QR: "/qr",

  // База знаний (Knowledge Base)
  KNOWLEDGE_BASE: "/knowledge-base",

  // Страница 404 (или редирект)
  NOT_FOUND: "*",
} as const;
