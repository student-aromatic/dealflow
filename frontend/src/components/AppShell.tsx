"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  Bell,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Command,
  GitPullRequest,
  Home,
  Inbox,
  LogOut,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useCompany } from "@/context/CompanyContext";
import { useAuth } from "@/context/AuthContext";
import { ThemeToggleButton, useTheme } from "@/context/ThemeContext";

const NAV_ITEMS = [
  { href: "/welcome", label: "Overview", icon: Home, hint: "Platform tour" },
  { href: "/", label: "Smart Intake", icon: Sparkles, hint: "Extract needs & offers" },
  { href: "/matches", label: "Match Explorer", icon: GitPullRequest, hint: "Ranked & explained" },
  { href: "/inbox", label: "Deal Pipeline", icon: Inbox, hint: "Incoming & sent" },
  { href: "/metrics", label: "Metrics & Audits", icon: BarChart3, hint: "Live benchmarks" },
];

const ROUTE_TITLES: Record<string, { section: string; label: string }> = {
  "/": { section: "Workspace", label: "Smart Intake" },
  "/matches": { section: "DealFlow", label: "Ranked Match Explorer" },
  "/inbox": { section: "DealFlow", label: "Deal Pipeline & Connections" },
  "/metrics": { section: "Workspace", label: "Judge Metrics & Audits" },
};

function DealFlowMark() {
  return (
    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-500 flex items-center justify-center shadow-[0_2px_10px_rgba(79,70,229,0.35)] shrink-0">
      <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6" cy="6" r="2.2" fill="currentColor" stroke="none" />
        <circle cx="18" cy="6" r="2.2" fill="currentColor" stroke="none" />
        <circle cx="6" cy="18" r="2.2" fill="currentColor" stroke="none" />
        <circle cx="18" cy="18" r="2.2" fill="currentColor" stroke="none" />
        <path d="M8 7.5L16 16.5" opacity="0.9" />
        <path d="M16 7.5L8 16.5" opacity="0.9" />
      </svg>
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    companies,
    activeCompany,
    activeCompanyId,
    setActiveCompanyId,
    incomingCount,
    storageMode,
    toasts,
    dismissToast,
    commandOpen,
    setCommandOpen,
  } = useCompany();
  const { user, authLoading, logout } = useAuth();
  const { theme } = useTheme();

  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [switcherQuery, setSwitcherQuery] = useState("");
  const [cmdQuery, setCmdQuery] = useState("");

  const isStandalone = pathname === "/login" || pathname === "/welcome";

  const isDark = theme === "dark";
  const routeMeta =
    ROUTE_TITLES[pathname] ||
    (pathname.startsWith("/matches")
      ? ROUTE_TITLES["/matches"]
      : pathname.startsWith("/inbox")
        ? ROUTE_TITLES["/inbox"]
        : pathname.startsWith("/metrics")
          ? ROUTE_TITLES["/metrics"]
          : ROUTE_TITLES["/"]);

  const starterIds = useMemo(
    () => new Set(["c001", "c002", "c003", "c004", "c005", "c006", "c007", "c008"]),
    []
  );

  const filteredSwitcherCompanies = useMemo(() => {
    const q = switcherQuery.trim().toLowerCase();
    const list = q
      ? companies.filter((c) =>
          `${c.name} ${c.city} ${c.state} ${c.industry}`.toLowerCase().includes(q)
        )
      : companies;
    return list.slice(0, 28);
  }, [companies, switcherQuery]);

  const cmdMatches = useMemo(() => {
    const q = cmdQuery.trim().toLowerCase();
    return companies
      .filter((c) => !q || `${c.name} ${c.city} ${c.industry}`.toLowerCase().includes(q))
      .slice(0, 8);
  }, [companies, cmdQuery]);

  const initials = activeCompany
    ? activeCompany.name
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase()
    : "SF";

  // Standalone full-bleed pages (/login and /welcome)
  if (isStandalone) {
    if (pathname === "/welcome" && (authLoading || !user)) {
      return (
        <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#070B14] flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
        </div>
      );
    }
    return <>{children}</>;
  }

  // Wait for session verification on protected workspace pages
  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#070B14] flex flex-col items-center justify-center gap-3 text-slate-600 dark:text-slate-300">
        <div className="w-9 h-9 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
        <span className="text-[12.5px] font-medium tracking-wide">
          Verifying secure session...
        </span>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen flex transition-colors duration-200 ${
        isDark ? "bg-[#090D16] text-slate-100" : "bg-[#F8FAFC] text-[#0F172A]"
      }`}
    >
      {/* Left Sidebar */}
      <aside
        className={`w-60 shrink-0 flex flex-col sticky top-0 h-screen z-30 border-r transition-colors duration-200 ${
          isDark
            ? "bg-[#0D1322] border-slate-800/80"
            : "bg-white border-slate-200/90"
        }`}
      >
        <div
          className={`h-14 px-4 flex items-center gap-2.5 border-b ${
            isDark ? "border-slate-800/80" : "border-slate-100"
          }`}
        >
          <DealFlowMark />
          <div className="flex flex-col leading-none">
            <span
              className={`font-bold text-[15.5px] tracking-tight ${
                isDark ? "text-white" : "text-[#0F172A]"
              }`}
            >
              DealFlow
            </span>
            <span
              className={`text-[10px] font-medium tracking-wide mt-0.5 ${
                isDark ? "text-indigo-300/70" : "text-slate-400"
              }`}
            >
              Explainable B2B Engine
            </span>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center justify-between px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
                  active
                    ? isDark
                      ? "bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-500 text-white shadow-[0_4px_16px_rgba(99,102,241,0.4)]"
                      : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_4px_12px_rgba(79,70,229,0.28)]"
                    : isDark
                      ? "text-slate-400 hover:bg-slate-800/70 hover:text-white"
                      : "text-slate-600 hover:bg-slate-50 hover:text-[#0F172A]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon
                    className={`w-4 h-4 ${
                      active
                        ? "text-white"
                        : isDark
                          ? "text-slate-400 group-hover:text-indigo-300"
                          : "text-slate-400 group-hover:text-indigo-600"
                    }`}
                    strokeWidth={active ? 2.2 : 1.9}
                  />
                  <span>{item.label}</span>
                </div>

                {item.href === "/metrics" && (
                  <span
                    className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full tabular-nums ${
                      active
                        ? "bg-white/25 text-white"
                        : isDark
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-emerald-100 text-emerald-700"
                    }`}
                  >
                    100%
                  </span>
                )}
                {item.href === "/inbox" && incomingCount > 0 && (
                  <span
                    className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full tabular-nums ${
                      active
                        ? "bg-white/25 text-white"
                        : "bg-rose-500 text-white"
                    }`}
                  >
                    {incomingCount}
                  </span>
                )}
                {item.href === "/matches" && active && (
                  <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-rose-500 text-white tabular-nums">
                    LIVE
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Storage & Active Company Avatar Card */}
        <div
          className={`p-3 border-t space-y-2.5 ${
            isDark ? "border-slate-800/80" : "border-slate-100"
          }`}
        >
          <div
            className={`px-2.5 py-2 rounded-xl border text-[11px] flex items-center justify-between ${
              isDark
                ? "bg-slate-900/70 border-slate-800 text-slate-400"
                : "bg-slate-50 border-slate-200/80 text-slate-500"
            }`}
          >
            <span className="font-medium">{companies.length || 100} firms</span>
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-500">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {storageMode === "mongodb" ? "MongoDB" : "In-Memory"}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setSwitcherOpen((prev) => !prev)}
            className={`w-full flex items-center gap-2.5 p-2 rounded-xl border text-left transition-colors ${
              isDark
                ? "bg-slate-900/60 border-slate-800 hover:border-indigo-500/50"
                : "bg-white border-slate-200/90 hover:border-indigo-300"
            }`}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <div
                className={`text-[12px] font-semibold truncate ${
                  isDark ? "text-white" : "text-[#0F172A]"
                }`}
              >
                {activeCompany?.name || "Loading..."}
              </div>
              <div
                className={`text-[10.5px] truncate ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                {activeCompany
                  ? `${activeCompany.city}, ${activeCompany.state_code}`
                  : "Demo profile"}
              </div>
            </div>
            <ChevronRight
              className={`w-3.5 h-3.5 shrink-0 ${
                isDark ? "text-slate-500" : "text-slate-400"
              }`}
            />
          </button>

          <button
            type="button"
            onClick={logout}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11.5px] font-medium transition-colors ${
              isDark
                ? "text-slate-400 hover:bg-rose-500/15 hover:text-rose-300"
                : "text-slate-500 hover:bg-rose-50 hover:text-rose-600"
            }`}
          >
            <span className="truncate">{user.email}</span>
            <span className="inline-flex items-center gap-1 shrink-0 font-semibold">
              <LogOut className="w-3.5 h-3.5" />
              Sign out
            </span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header
          className={`h-14 px-6 flex items-center justify-between gap-4 sticky top-0 z-20 border-b backdrop-blur-md transition-colors duration-200 ${
            isDark
              ? "bg-[#0D1322]/90 border-slate-800/80"
              : "bg-white/90 border-slate-200/80"
          }`}
        >
          {/* Left: Breadcrumb */}
          <div className="flex items-center gap-2 text-[13px] min-w-0">
            <span className={isDark ? "text-slate-500" : "text-slate-400"}>
              {routeMeta.section}
            </span>
            <span className={isDark ? "text-slate-700" : "text-slate-300"}>/</span>
            <span
              className={`font-semibold truncate ${
                isDark ? "text-white" : "text-[#0F172A]"
              }`}
            >
              {routeMeta.label}
            </span>
            {activeCompany && (
              <span
                className={`hidden xl:inline-flex items-center gap-1 ml-2 px-2 py-0.5 rounded-full text-[11px] font-medium border ${
                  isDark
                    ? "bg-amber-500/15 border-amber-500/30 text-amber-300"
                    : "bg-indigo-50 border-indigo-200/70 text-indigo-700"
                }`}
              >
                {activeCompany.city} Hub
              </span>
            )}
          </div>

          {/* Right: Search + Prominent Gradient Company Switcher + Bell */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className={`hidden md:flex items-center gap-2 h-8.5 py-1.5 px-3 rounded-xl border text-[12px] transition-colors w-60 lg:w-72 ${
                isDark
                  ? "bg-slate-900/80 border-slate-700/80 text-slate-400 hover:border-indigo-500/60"
                  : "bg-slate-50/90 border-slate-200 text-slate-500 hover:bg-slate-100/80"
              }`}
            >
              <Search className="w-3.5 h-3.5 opacity-60 shrink-0" />
              <span className="truncate">Search 100+ B2B companies, needs...</span>
              <kbd
                className={`ml-auto inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-medium rounded border ${
                  isDark
                    ? "bg-slate-800 border-slate-700 text-slate-400"
                    : "bg-white border-slate-200 text-slate-400"
                }`}
              >
                <Command className="w-2.5 h-2.5" />K
              </kbd>
            </button>

            {/* Prominent Viewing As Switcher */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setSwitcherOpen((prev) => !prev)}
                className={`flex items-center gap-2 h-9 pl-3 pr-2.5 rounded-xl text-[12.5px] font-medium transition-all shadow-sm ${
                  isDark
                    ? "bg-gradient-to-r from-indigo-600/80 to-purple-600/80 hover:from-indigo-500 hover:to-purple-500 text-white border border-indigo-400/30"
                    : "bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-[0_2px_10px_rgba(79,70,229,0.28)]"
                }`}
              >
                <span className="text-white/80 text-[11px] font-normal whitespace-nowrap hidden sm:inline">
                  Viewing as:
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold whitespace-nowrap">
                  <Building2 className="w-3.5 h-3.5" />
                  {activeCompany
                    ? `${activeCompany.name} (${activeCompany.city}, ${activeCompany.state_code})`
                    : "Loading..."}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-white/80" />
              </button>

              {switcherOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setSwitcherOpen(false)}
                  />
                  <div
                    className={`absolute right-0 mt-2 w-80 rounded-xl border shadow-2xl z-40 overflow-hidden animate-fade-in-up ${
                      isDark
                        ? "bg-[#111827] border-slate-700 text-slate-100"
                        : "bg-white border-slate-200 text-[#0F172A]"
                    }`}
                  >
                    <div
                      className={`p-2.5 border-b ${
                        isDark ? "border-slate-800 bg-slate-900/60" : "border-slate-100 bg-slate-50"
                      }`}
                    >
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                        <input
                          autoFocus
                          value={switcherQuery}
                          onChange={(e) => setSwitcherQuery(e.target.value)}
                          placeholder="Search 100 companies..."
                          className={`w-full h-8 pl-8 pr-3 text-[12px] rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500/30 ${
                            isDark
                              ? "bg-slate-950 border-slate-700 text-white"
                              : "bg-white border-slate-200 text-[#0F172A]"
                          }`}
                        />
                      </div>
                    </div>
                    <div className="max-h-80 overflow-y-auto py-1">
                      {filteredSwitcherCompanies.map((c) => {
                        const isSelected = c.id === activeCompanyId;
                        const isStarter = starterIds.has(c.id);
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => {
                              setActiveCompanyId(c.id);
                              setSwitcherOpen(false);
                              setSwitcherQuery("");
                            }}
                            className={`w-full text-left px-3 py-2 flex items-center justify-between gap-2 text-[12px] transition-colors ${
                              isSelected
                                ? isDark
                                  ? "bg-indigo-500/20 text-indigo-300"
                                  : "bg-indigo-50 text-indigo-700"
                                : isDark
                                  ? "hover:bg-slate-800/80 text-slate-200"
                                  : "hover:bg-slate-50 text-[#0F172A]"
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="font-semibold truncate">{c.name}</span>
                                {isStarter && (
                                  <span className="px-1.5 py-0.2 text-[9px] font-bold uppercase tracking-wide rounded bg-amber-100 text-amber-800 shrink-0">
                                    Demo
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-400 truncate">
                                {c.city}, {c.state_code} · {c.industry}
                              </div>
                            </div>
                            {isSelected && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>

            <ThemeToggleButton />

            <Link
              href="/inbox"
              title="Deal Pipeline notifications"
              className={`relative w-9 h-9 rounded-xl border flex items-center justify-center transition-colors ${
                isDark
                  ? "bg-slate-900 border-slate-700/80 text-slate-300 hover:text-white"
                  : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Bell className="w-4 h-4" />
              {incomingCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
              )}
            </Link>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 min-w-0">{children}</main>
      </div>

      {/* Cmd+K Command Palette */}
      {commandOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4">
          <div
            className="fixed inset-0 bg-slate-900/35 backdrop-blur-[2px]"
            onClick={() => setCommandOpen(false)}
          />
          <div className="relative w-full max-w-lg bg-white text-[#0F172A] rounded-2xl border border-slate-200 shadow-2xl overflow-hidden animate-fade-in-up">
            <div className="flex items-center px-4 border-b border-slate-100">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                autoFocus
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Jump to a page or switch active company..."
                className="flex-1 h-12 px-3 text-[13px] bg-transparent focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setCommandOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-2 max-h-80 overflow-y-auto space-y-2">
              <div>
                <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Quick Navigation
                </div>
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => {
                        router.push(item.href);
                        setCommandOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-[13px] hover:bg-indigo-50 text-[#0F172A]"
                    >
                      <span className="flex items-center gap-2.5 font-medium">
                        <Icon className="w-4 h-4 text-indigo-500" />
                        {item.label}
                      </span>
                      <span className="text-[11px] text-slate-400">{item.hint}</span>
                    </button>
                  );
                })}
              </div>
              <div>
                <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Switch Viewing Company
                </div>
                {cmdMatches.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setActiveCompanyId(c.id);
                      setCommandOpen(false);
                      setCmdQuery("");
                    }}
                    className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-[12px] hover:bg-indigo-50 text-[#0F172A]"
                  >
                    <span className="font-medium">
                      {c.name}{" "}
                      <span className="text-slate-400 font-normal">
                        ({c.city}, {c.state_code})
                      </span>
                    </span>
                    <span className="text-[11px] text-slate-500">{c.industry}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Stack */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="bg-white text-[#0F172A] border border-slate-200 rounded-xl shadow-xl p-3.5 flex items-start gap-3 animate-fade-in-up"
          >
            <CheckCircle2
              className={`w-4 h-4 mt-0.5 shrink-0 ${
                t.variant === "error"
                  ? "text-[#E11D48]"
                  : t.variant === "info"
                    ? "text-[#4F46E5]"
                    : "text-[#059669]"
              }`}
            />
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-semibold text-[#0F172A]">{t.title}</div>
              {t.description && (
                <div className="text-[12px] text-slate-500 mt-0.5">{t.description}</div>
              )}
              {t.href && (
                <Link
                  href={t.href}
                  onClick={() => dismissToast(t.id)}
                  className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#4F46E5] hover:text-indigo-700 mt-1.5"
                >
                  {t.hrefLabel || "Open"}
                  <ArrowRight className="w-3 h-3" />
                </Link>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(t.id)}
              className="text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
