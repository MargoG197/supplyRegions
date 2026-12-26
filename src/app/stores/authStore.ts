import { create } from "zustand";

import { ACCESS_KEY, REFRESH_KEY } from "@/shared/api/http";
import { AuthUser, JwtPayload, LoginRequest } from "@/shared/types/auth";
import { authService } from "@/services/authService";

const USER_KEY = "auth_user";

function decodeJwt(token: string): JwtPayload | null {
  try {
    const [, payload] = token.split(".");
    if (!payload) return null;
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join(""),
    );
    return JSON.parse(json) as JwtPayload;
  } catch {
    return null;
  }
}

function isTokenExpired(token: string): boolean {
  const p = decodeJwt(token);
  if (!p?.exp) return false;
  return p.exp * 1000 <= Date.now();
}

function readUser(): AuthUser | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

interface AuthState {
  currentUser: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  isLoading: boolean;

  login: (data: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  init: () => Promise<void>;
  setTokens: (access: string, refresh: string) => void;
  clearSession: () => void;
  setUser: (user: AuthUser | null) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  currentUser: readUser(),
  accessToken: localStorage.getItem(ACCESS_KEY),
  refreshToken: localStorage.getItem(REFRESH_KEY),
  isLoading: true,

  setTokens: (access, refresh) => {
    localStorage.setItem(ACCESS_KEY, access);
    localStorage.setItem(REFRESH_KEY, refresh);
    set({ accessToken: access, refreshToken: refresh });
  },

  setUser: (user) => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
    set({ currentUser: user });
  },

  clearSession: () => {
    localStorage.removeItem(ACCESS_KEY);
    localStorage.removeItem(REFRESH_KEY);
    localStorage.removeItem(USER_KEY);
    set({ accessToken: null, refreshToken: null, currentUser: null });
  },

  login: async (data) => {
    const tokens = await authService.login(data);
    localStorage.setItem(ACCESS_KEY, tokens.access);
    localStorage.setItem(REFRESH_KEY, tokens.refresh);

    const payload = decodeJwt(tokens.access);
    const user: AuthUser = {
      id: payload?.user_id ?? 0,
      email: payload?.email ?? data.email,
      full_name: payload?.email ?? data.email,
      role: payload?.role ?? "curator",
    };
    localStorage.setItem(USER_KEY, JSON.stringify(user));

    set({
      accessToken: tokens.access,
      refreshToken: tokens.refresh,
      currentUser: user,
      isLoading: false,
    });
  },

  logout: async () => {
    const refresh = localStorage.getItem(REFRESH_KEY);
    try {
      if (refresh) await authService.logout({ refresh });
    } catch {
      // игнорируем — локально чистим в любом случае
    } finally {
      get().clearSession();
    }
  },

  init: async () => {
    const { accessToken, refreshToken } = get();

    if (!accessToken && !refreshToken) {
      set({ isLoading: false });
      return;
    }

    // access жив — сессию восстанавливаем
    if (accessToken && !isTokenExpired(accessToken)) {
      set({ isLoading: false });
      return;
    }

    // access протух — пробуем refresh
    if (refreshToken) {
      try {
        const tokens = await authService.refresh({ refresh: refreshToken });
        localStorage.setItem(ACCESS_KEY, tokens.access);
        localStorage.setItem(REFRESH_KEY, tokens.refresh);
        set({
          accessToken: tokens.access,
          refreshToken: tokens.refresh,
          isLoading: false,
        });
        return;
      } catch {
        // refresh не сработал
      }
    }

    get().clearSession();
    set({ isLoading: false });
  },
}));

export const isStaff = (u: AuthUser | null) =>
  !!u && (u.role === "staff" || u.role === "superadmin");
