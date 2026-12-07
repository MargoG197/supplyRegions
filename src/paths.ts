// src/paths.ts

export const PATHS = {
  // Корень
  ROOT: "/",

  // Регистрация
  REGISTRATION: "/registration",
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
    WITHDRAWAL: "/reports/withdrawal",
    WRITE_OFF: "/reports/write-off",
    DISTRIBUTION: "/reports/distribution",
    DISTRIBUTION_REPORT: "/reports/distribution-report",
    INFO_LETTER_REPORT: "/reports/info-letter-report",
    // Детали карточек
    WITHDRAWAL_DETAIL: (id: string | number) => `/reports/withdrawal/${id}`,
    WRITE_OFF_DETAIL: (id: string | number) => `/reports/write-off/${id}`,
    INFO_LETTER_DETAIL: (id: string | number) => `/reports/info-letter/${id}`,
    DISTRIBUTION_DETAIL: (id: string | number) => `/reports/distribution/${id}`,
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