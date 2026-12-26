import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { ValidationError } from "../types/auth";
import { DetailError } from "../types/api";

export const ACCESS_KEY = "access_token";
export const REFRESH_KEY = "refresh_token";

const API_URL = import.meta.env.VITE_API_URL ?? "";

export const http = axios.create({
  baseURL: API_URL,
});

// --- Bearer ---
http.interceptors.request.use((config) => {
  const token = localStorage.getItem(ACCESS_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// --- 401 -> refresh -> retry (с ротацией и очередью) ---
type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };

let isRefreshing = false;
let pending: Array<(token: string | null) => void> = [];

const refreshTokens = async (): Promise<string | null> => {
  const refresh = localStorage.getItem(REFRESH_KEY);
  if (!refresh) return null;

  try {
    // отдельный axios без интерцепторов, чтобы не уйти в рекурсию
    const { data } = await axios.post<{ access: string; refresh: string }>(
      `${API_URL}/api/v1/auth/refresh/`,
      { refresh },
    );
    localStorage.setItem(ACCESS_KEY, data.access);
    localStorage.setItem(REFRESH_KEY, data.refresh);
    return data.access;
  } catch {
    localStorage.removeItem(ACCESS_KEY);
    localStorage.removeItem(REFRESH_KEY);
    return null;
  }
};

http.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetryConfig | undefined;
    const status = error.response?.status;
    const url = original?.url ?? "";

    const isPublicAuthApi =
      url.includes("/api/v1/auth/login/") ||
      url.includes("/api/v1/auth/refresh/") ||
      url.includes("/api/v1/auth/password-reset/request/") ||
      url.includes("/api/v1/auth/password-reset/confirm/") ||
      url.includes("/api/v1/auth/invites/accept/");

    if (status === 401 && original && !original._retry && !isPublicAuthApi) {
      original._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          pending.push((token) => {
            if (!token) return reject(error);
            original.headers.Authorization = `Bearer ${token}`;
            resolve(http(original));
          });
        });
      }

      isRefreshing = true;
      const token = await refreshTokens();
      isRefreshing = false;

      pending.forEach((cb) => cb(token));
      pending = [];

      if (token) {
        original.headers.Authorization = `Bearer ${token}`;
        return http(original);
      }
    }

    return Promise.reject(error);
  },
);

// --- Разбор ошибок ---
export interface ApiError {
  status: number;
  message: string;
  fields?: Record<string, string[]>;
}

export function parseApiError(error: unknown): ApiError {
  const axiosErr = error as AxiosError<ValidationError | DetailError>;
  const status = axiosErr.response?.status ?? 0;
  const data = axiosErr.response?.data;

  if (data && typeof data === "object" && "detail" in data) {
    return { status, message: String(data.detail) };
  }
  if (data && typeof data === "object") {
    const fields = data as Record<string, string[]>;
    const first = Object.values(fields)[0]?.[0];
    return { status, message: first ?? "Ошибка запроса", fields };
  }
  return { status, message: axiosErr.message || "Сетевая ошибка" };
}
