"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  fetchCurrentUser,
  loginRequest,
  logoutRequest,
  type AuthUser,
} from "@/lib/api";

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  authLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const TOKEN_STORAGE_KEY = "dealflow_session_token";
const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const savedToken =
      typeof window !== "undefined"
        ? window.sessionStorage.getItem(TOKEN_STORAGE_KEY)
        : null;

    fetchCurrentUser(savedToken)
      .then((res) => {
        if (!active) return;
        setUser(res.user);
        setToken(savedToken);
      })
      .catch(() => {
        if (!active) return;
        if (typeof window !== "undefined") {
          window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
        }
        setUser(null);
        setToken(null);
      })
      .finally(() => {
        if (active) setAuthLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  // Route guard: redirect unauthenticated users to /login
  useEffect(() => {
    if (authLoading) return;
    if (!user && pathname !== "/login") {
      router.replace("/login");
    }
  }, [authLoading, user, pathname, router]);

  const login = useCallback(async (email: string, password: string) => {
    const res = await loginRequest(email, password);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(TOKEN_STORAGE_KEY, res.token);
    }
    setToken(res.token);
    setUser(res.user);
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutRequest(token);
    } catch {
      // clear local session even if backend already restarted
    }
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    }
    setToken(null);
    setUser(null);
    router.replace("/login");
  }, [token, router]);

  return (
    <AuthContext.Provider value={{ user, token, authLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
