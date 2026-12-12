"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { fetchCompanies, fetchConnections } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import type { Company } from "@/types/dealflow";

interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant?: "success" | "info" | "error";
  href?: string;
  hrefLabel?: string;
}

interface CompanyContextValue {
  companies: Company[];
  activeCompanyId: string;
  activeCompany: Company | null;
  setActiveCompanyId: (id: string) => void;
  refreshCompanies: () => Promise<void>;
  refreshInboxCount: () => Promise<void>;
  incomingCount: number;
  storageMode: string;
  loading: boolean;
  error: string | null;
  toasts: ToastItem[];
  pushToast: (toast: Omit<ToastItem, "id">) => void;
  dismissToast: (id: string) => void;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
}

const CompanyContext = createContext<CompanyContextValue | null>(null);

export function CompanyProvider({ children }: { children: React.ReactNode }) {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [activeCompanyId, setActiveCompanyIdState] = useState<string>("c001");
  const [storageMode, setStorageMode] = useState<string>("in-memory");
  const [incomingCount, setIncomingCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const { user } = useAuth();

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback((toast: Omit<ToastItem, "id">) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5200);
  }, []);

  const refreshCompanies = useCallback(async () => {
    try {
      setError(null);
      const data = await fetchCompanies();
      setCompanies(data.companies);
      setStorageMode(data.storage);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to reach DealFlow API");
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshInboxCount = useCallback(async () => {
    try {
      const data = await fetchConnections(activeCompanyId);
      setIncomingCount(data.incoming.filter((c) => c.status === "Requested").length);
    } catch {
      // ignore count error silently
    }
  }, [activeCompanyId]);

  useEffect(() => {
    const saved = typeof window !== "undefined" ? window.localStorage.getItem("dealflow_active_company") : null;
    if (saved) setActiveCompanyIdState(saved);
    refreshCompanies();
  }, [refreshCompanies]);

  useEffect(() => {
    if (user && companies.length === 0) {
      refreshCompanies();
    }
  }, [user, companies.length, refreshCompanies]);

  useEffect(() => {
    if (!loading) {
      refreshInboxCount();
    }
  }, [activeCompanyId, loading, refreshInboxCount]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setCommandOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const setActiveCompanyId = useCallback((id: string) => {
    setActiveCompanyIdState(id);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("dealflow_active_company", id);
    }
  }, []);

  const activeCompany = companies.find((c) => c.id === activeCompanyId) || companies[0] || null;

  return (
    <CompanyContext.Provider
      value={{
        companies,
        activeCompanyId: activeCompany?.id || activeCompanyId,
        activeCompany,
        setActiveCompanyId,
        refreshCompanies,
        refreshInboxCount,
        incomingCount,
        storageMode,
        loading,
        error,
        toasts,
        pushToast,
        dismissToast,
        commandOpen,
        setCommandOpen,
      }}
    >
      {children}
    </CompanyContext.Provider>
  );
}

export function useCompany() {
  const ctx = useContext(CompanyContext);
  if (!ctx) throw new Error("useCompany must be used inside CompanyProvider");
  return ctx;
}
