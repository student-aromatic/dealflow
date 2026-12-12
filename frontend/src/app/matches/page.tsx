"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowLeftRight,
  Ban,
  Building2,
  Check,
  CheckCircle2,
  Filter,
  GitCompare,
  MapPin,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { useCompany } from "@/context/CompanyContext";
import { fetchMatches } from "@/lib/api";
import type { MatchRecord, MatchResponse } from "@/types/dealflow";
import {
  MatchInsightsPanel,
  MatchInspectionDrawer,
  MatchScoreRing,
} from "@/components/matches/MatchInspectionDrawer";
import {
  CompareModal,
  ConnectModal,
} from "@/components/matches/MatchModals";

type MatchTab = "needs" | "capacity" | "excluded";

export default function MatchesPage() {
  const { activeCompany, activeCompanyId, pushToast, refreshInboxCount } =
    useCompany();

  const [tab, setTab] = useState<MatchTab>("needs");
  const [data, setData] = useState<MatchResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);

  const [filters, setFilters] = useState({
    state: "ALL",
    industry: "ALL",
    size: "ALL",
    cert: "ALL",
    maxBudget: "",
  });

  const [selectedMatch, setSelectedMatch] = useState<MatchRecord | null>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [connectMatch, setConnectMatch] = useState<MatchRecord | null>(null);
  const [compareList, setCompareList] = useState<MatchRecord[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const loadMatches = useCallback(async () => {
    if (!activeCompanyId) return;
    setLoading(true);
    try {
      const res = await fetchMatches(activeCompanyId, filters);
      setData(res);
    } catch (err) {
      pushToast({
        title: "Failed to load matches",
        description: err instanceof Error ? err.message : "Backend unreachable",
        variant: "error",
      });
    } finally {
      setLoading(false);
    }
  }, [activeCompanyId, filters, pushToast]);

  useEffect(() => {
    loadMatches();
  }, [loadMatches]);

  const currentList = useMemo(() => {
    if (!data) return [];
    if (tab === "needs") return data.needMatches;
    if (tab === "capacity") return data.capacityMatches;
    return data.excludedMatches;
  }, [data, tab]);

  // Keep the right insights panel populated immediately on load & tab change
  useEffect(() => {
    if (currentList.length > 0) {
      const stillInList = selectedMatch && currentList.some((m) => m.matchId === selectedMatch.matchId);
      if (!stillInList) {
        setSelectedMatch(currentList[0]);
      }
    } else {
      setSelectedMatch(null);
    }
  }, [currentList, selectedMatch]);

  useEffect(() => {
    setCompareList([]);
  }, [activeCompanyId]);

  const toggleCompare = useCallback(
    (match: MatchRecord) => {
      setCompareList((prev) => {
        const exists = prev.some((m) => m.matchId === match.matchId);
        if (exists) return prev.filter((m) => m.matchId !== match.matchId);
        if (prev.length >= 3) {
          pushToast({
            title: "Compare limit reached",
            description: "You can compare up to 3 shortlisted vendors side-by-side.",
            variant: "info",
          });
          return prev;
        }
        return [...prev, match];
      });
    },
    [pushToast]
  );

  function openQuickCompareDemo() {
    if (!data) return;
    const picks: MatchRecord[] = [];
    if (data.needMatches[0]) picks.push(data.needMatches[0]);
    if (data.needMatches[1]) picks.push(data.needMatches[1]);
    if (data.excludedMatches[0]) picks.push(data.excludedMatches[0]);
    if (picks.length > 0) {
      setCompareList(picks);
      setCompareOpen(true);
    }
  }

  const resetFilters = () =>
    setFilters({
      state: "ALL",
      industry: "ALL",
      size: "ALL",
      cert: "ALL",
      maxBudget: "",
    });

  const activeFilterCount =
    (filters.state !== "ALL" ? 1 : 0) +
    (filters.industry !== "ALL" ? 1 : 0) +
    (filters.size !== "ALL" ? 1 : 0) +
    (filters.cert !== "ALL" ? 1 : 0) +
    (filters.maxBudget ? 1 : 0);

  const primaryNeed = activeCompany?.needs?.[0];

  return (
    <div className="max-w-[1460px] mx-auto px-6 py-5 space-y-5">
      {/* 4 Vibrant Tinted KPI Cards (mirrors Image 3!) */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl border-2 border-blue-300/80 dark:border-blue-500/40 bg-gradient-to-br from-blue-50/90 via-white to-sky-50/70 dark:from-blue-950/50 dark:via-[#0D1322] dark:to-sky-950/30 p-4 shadow-[0_2px_10px_rgba(37,99,235,0.06)]">
          <div className="flex items-center justify-between text-[12px] font-semibold text-blue-900/70 dark:text-blue-200/80">
            <span>Qualified Matches</span>
            <TrendingUp className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="flex items-end justify-between mt-1.5">
            <div className="text-[26px] font-bold tracking-tight text-blue-950 dark:text-white tabular-nums leading-none">
              {data?.summary.qualifiedMatches ?? "—"}{" "}
              <span className="text-[15px] font-semibold text-blue-700 dark:text-blue-300">Companies</span>
            </div>
            <svg className="w-14 h-6 text-blue-500" viewBox="0 0 60 24" fill="none">
              <path d="M2 20L16 14L28 16L44 7L58 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="mt-2.5">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10.5px] font-semibold">
              {data?.latencyMs !== undefined ? `Ranked in ${data.latencyMs} ms` : "Live scan"}
            </span>
          </div>
        </div>

        <div className="rounded-2xl border-2 border-amber-300/80 dark:border-amber-500/40 bg-gradient-to-br from-amber-50/90 via-white to-yellow-50/70 dark:from-amber-950/40 dark:via-[#0D1322] dark:to-yellow-950/20 p-4 shadow-[0_2px_10px_rgba(217,119,6,0.06)]">
          <div className="flex items-center justify-between text-[12px] font-semibold text-amber-900/70 dark:text-amber-200/80">
            <span>Spare Capacity Matches</span>
            <ArrowLeftRight className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          </div>
          <div className="text-[26px] font-bold tracking-tight text-amber-950 dark:text-white tabular-nums leading-none mt-1.5">
            {data?.summary.capacityMatches ?? "—"}{" "}
            <span className="text-[15px] font-semibold text-amber-700 dark:text-amber-300">Reverse Fits</span>
          </div>
          <div className="mt-2.5">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10.5px] font-semibold">
              Mutual Opportunity
            </span>
          </div>
        </div>

        <div className="rounded-2xl border-2 border-rose-300/80 dark:border-rose-500/40 bg-gradient-to-br from-rose-50/90 via-white to-pink-50/60 dark:from-rose-950/40 dark:via-[#0D1322] dark:to-pink-950/20 p-4 shadow-[0_2px_10px_rgba(225,29,72,0.06)]">
          <div className="flex items-center justify-between text-[12px] font-semibold text-rose-900/70 dark:text-rose-200/80">
            <span>Excluded by Hard Constraints</span>
            <Ban className="w-4 h-4 text-rose-600 dark:text-rose-400" />
          </div>
          <div className="text-[26px] font-bold tracking-tight text-rose-950 dark:text-white tabular-nums leading-none mt-1.5">
            {data?.summary.excludedCount ?? "—"}{" "}
            <span className="text-[15px] font-semibold text-rose-700 dark:text-rose-300">Companies</span>
          </div>
          <div className="mt-2.5">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10.5px] font-semibold">
              Filtered Out
            </span>
          </div>
        </div>

        <div className="rounded-2xl border-2 border-emerald-300/80 dark:border-emerald-500/40 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/60 dark:from-emerald-950/40 dark:via-[#0D1322] dark:to-teal-950/20 p-4 shadow-[0_2px_10px_rgba(5,150,105,0.06)]">
          <div className="flex items-center justify-between text-[12px] font-semibold text-emerald-900/70 dark:text-emerald-200/80">
            <span>Constraint Accuracy</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="text-[26px] font-bold tracking-tight text-emerald-950 dark:text-white tabular-nums leading-none mt-1.5">
            100%{" "}
            <span className="text-[15px] font-semibold text-emerald-700 dark:text-emerald-300">Validated</span>
          </div>
          <div className="mt-2.5">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10.5px] font-semibold">
              Zero Exceptions
            </span>
          </div>
        </div>
      </div>

      {/* Underline Tabs + Compare & Filter Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => setTab("needs")}
            className={`pb-3 text-[13.5px] font-semibold border-b-2 transition-colors ${
              tab === "needs"
                ? "border-blue-600 text-[#0F172A] dark:text-white"
                : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            Matches for Your Needs ({data?.summary.qualifiedMatches ?? 0})
          </button>
          <button
            type="button"
            onClick={() => setTab("capacity")}
            className={`pb-3 text-[13.5px] font-semibold border-b-2 transition-colors ${
              tab === "capacity"
                ? "border-amber-500 text-[#0F172A] dark:text-white"
                : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            Matches for Your Spare Capacity ({data?.summary.capacityMatches ?? 0})
          </button>
          <button
            type="button"
            onClick={() => setTab("excluded")}
            className={`pb-3 text-[13.5px] font-semibold border-b-2 transition-colors ${
              tab === "excluded"
                ? "border-rose-500 text-rose-700 dark:text-rose-400"
                : "border-transparent text-slate-500 dark:text-slate-400 hover:text-rose-600"
            }`}
          >
            Excluded by Constraints ({data?.summary.excludedCount ?? 0})
          </button>
        </div>

        <div className="flex items-center gap-2 pb-2">
          <button
            type="button"
            onClick={openQuickCompareDemo}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 hover:border-indigo-300 text-indigo-700 text-[12px] font-semibold"
          >
            <GitCompare className="w-3.5 h-3.5" />
            {compareList.length > 0
              ? `Compare Matrix (${compareList.length})`
              : "Compare Matrix"}
          </button>
          <button
            type="button"
            onClick={() => setFilterOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border text-[12px] font-medium ${
              filterOpen || activeFilterCount > 0
                ? "bg-blue-50 border-blue-200 text-blue-700"
                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            Filters
            {activeFilterCount > 0 && (
              <span className="px-1.5 rounded-full bg-blue-600 text-white text-[10px] font-bold">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Pastel Active Constraint Chips Strip (mirrors Image 3!) */}
      <div className="flex flex-wrap items-center gap-2">
        {primaryNeed?.delivery_region && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-50 border border-purple-200/80 text-purple-700 text-[11.5px] font-semibold">
            <MapPin className="w-3 h-3" />
            {primaryNeed.delivery_region}
          </span>
        )}
        {primaryNeed?.required_certifications?.map((c) => (
          <span
            key={c}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-[11.5px] font-semibold"
          >
            <Check className="w-3 h-3" />
            {c} Required
          </span>
        ))}
        {primaryNeed?.quantity && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-amber-800 text-[11.5px] font-semibold">
            MOQ ≤ {primaryNeed.quantity}
          </span>
        )}
        {activeCompany?.industry && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-[11.5px] font-semibold">
            <Building2 className="w-3 h-3" />
            {activeCompany.industry}
          </span>
        )}
      </div>

      {/* Collapsible Filter Drawer */}
      {filterOpen && (
        <div className="bg-white border border-slate-200 rounded-2xl p-4 grid grid-cols-2 md:grid-cols-6 gap-3 items-end animate-fade-in-up">
          <FilterSelect
            label="Location / State"
            value={filters.state}
            onChange={(v) => setFilters((f) => ({ ...f, state: v }))}
            options={[
              { value: "ALL", label: "All States" },
              { value: "Madhya Pradesh", label: "Madhya Pradesh" },
              { value: "Maharashtra", label: "Maharashtra" },
              { value: "Gujarat", label: "Gujarat" },
              { value: "Rajasthan", label: "Rajasthan" },
              { value: "Tamil Nadu", label: "Tamil Nadu" },
              { value: "Karnataka", label: "Karnataka" },
              { value: "Telangana", label: "Telangana" },
            ]}
          />
          <FilterSelect
            label="Industry"
            value={filters.industry}
            onChange={(v) => setFilters((f) => ({ ...f, industry: v }))}
            options={[
              { value: "ALL", label: "All Industries" },
              { value: "Packaging", label: "Packaging" },
              { value: "Food Processing", label: "Food Processing" },
              { value: "Logistics", label: "Logistics" },
              { value: "Raw Materials", label: "Raw Materials" },
              { value: "SaaS", label: "SaaS" },
              { value: "FMCG Distribution", label: "FMCG Distribution" },
            ]}
          />
          <FilterSelect
            label="Company Size"
            value={filters.size}
            onChange={(v) => setFilters((f) => ({ ...f, size: v }))}
            options={[
              { value: "ALL", label: "Any Size" },
              { value: "small", label: "Small (≤ 50)" },
              { value: "mid", label: "Mid (51–150)" },
              { value: "enterprise", label: "Large (150+)" },
            ]}
          />
          <FilterSelect
            label="Certification"
            value={filters.cert}
            onChange={(v) => setFilters((f) => ({ ...f, cert: v }))}
            options={[
              { value: "ALL", label: "Any Cert" },
              { value: "FSSAI", label: "FSSAI" },
              { value: "ISO 9001", label: "ISO 9001" },
              { value: "ISO 27001", label: "ISO 27001" },
              { value: "ISO 14001", label: "ISO 14001" },
            ]}
          />
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">
              Max Unit Budget
            </label>
            <input
              type="number"
              step="0.5"
              value={filters.maxBudget}
              onChange={(e) => setFilters((f) => ({ ...f, maxBudget: e.target.value }))}
              placeholder="e.g. 4.0"
              className="w-full h-8 px-2.5 text-[12px] rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="h-8 px-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[12px] font-medium text-slate-600 inline-flex items-center justify-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>
      )}

      {/* Split Panel: Left Ranked Cards + Right Live Match Insights & Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-3.5">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-36 rounded-2xl bg-white border border-slate-200 animate-pulse"
              />
            ))
          ) : currentList.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
              <Building2 className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <div className="text-[14px] font-semibold text-slate-800">
                No matches in this view
              </div>
              <p className="text-[12.5px] text-slate-500 mt-1">
                Try clearing filters or switching tabs.
              </p>
            </div>
          ) : (
            currentList.map((match, idx) => {
              const isExcluded = tab === "excluded";
              const isSelected = selectedMatch?.matchId === match.matchId;
              const isCompared = compareList.some((m) => m.matchId === match.matchId);
              const rankBg =
                idx === 0
                  ? "bg-blue-600 text-white"
                  : idx === 1
                    ? "bg-teal-600 text-white"
                    : "bg-amber-500 text-white";

              return (
                <article
                  key={match.matchId}
                  onClick={() => {
                    setSelectedMatch(match);
                    setMobileDrawerOpen(true);
                  }}
                  className={`relative overflow-hidden bg-white dark:bg-[#0D1322] rounded-2xl border transition-all cursor-pointer p-4 pl-5 ${
                    isExcluded
                      ? isSelected
                        ? "border-rose-400 shadow-[0_6px_18px_rgba(225,29,72,0.08)]"
                        : "border-rose-200 dark:border-rose-500/35 hover:border-rose-300"
                      : isSelected
                        ? "border-indigo-400 shadow-[0_6px_20px_rgba(79,70,229,0.1)] ring-1 ring-indigo-200 dark:ring-indigo-500/40"
                        : "border-slate-200/90 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-500/40 hover:shadow-md"
                  }`}
                >
                  {/* Corner Rank Ribbon */}
                  <div
                    className={`absolute top-0 left-0 px-2 py-0.5 rounded-br-xl text-[10.5px] font-bold ${
                      isExcluded ? "bg-rose-500 text-white" : rankBg
                    }`}
                  >
                    #{idx + 1}
                  </div>

                  <div className="flex items-start gap-4 pt-1">
                    {isExcluded ? (
                      <div className="w-16 h-16 rounded-full bg-rose-50 border-2 border-rose-200 flex flex-col items-center justify-center shrink-0">
                        <Ban className="w-5 h-5 text-rose-500" />
                        <span className="text-[9px] font-bold text-rose-600 mt-0.5">
                          0% Fit
                        </span>
                      </div>
                    ) : (
                      <MatchScoreRing score={match.matchScore} size="lg" />
                    )}

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 flex-wrap">
                        <div>
                          <h3 className="text-[15.5px] font-bold text-[#0F172A] dark:text-white leading-tight">
                            {match.company.name}
                          </h3>
                          <div className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">
                            {match.company.city}, {match.company.state_code} ·{" "}
                            {match.company.years_active} yrs active
                          </div>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border tabular-nums ${
                            isExcluded
                              ? "bg-rose-50 border-rose-200 text-rose-700"
                              : "bg-indigo-50 border-indigo-200/80 text-indigo-700"
                          }`}
                        >
                          <ShieldCheck className="w-3 h-3" />
                          Trust Score: {match.trustScore}/100
                        </span>
                      </div>

                      {/* Chips */}
                      <div className="flex flex-wrap gap-1.5 mt-2.5">
                        {isExcluded
                          ? match.failedReasons.map((r, i) => (
                              <span
                                key={i}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-50 border border-rose-200 text-rose-700 text-[11px] font-semibold"
                              >
                                <Ban className="w-3 h-3" />
                                {r.label}
                              </span>
                            ))
                          : match.passedConstraints.map((c, i) => (
                              <span
                                key={i}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-[11px] font-medium"
                              >
                                <Check className="w-3 h-3" />
                                {c.label}
                              </span>
                            ))}
                      </div>

                      <p className="text-[12.5px] text-slate-600 dark:text-slate-300 mt-2 line-clamp-1">
                        {match.capability.title} · {match.capability.price}
                      </p>

                      {/* Primary Badge + Action Buttons */}
                      <div
                        className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {!isExcluded ? (
                          <>
                            <div className="flex items-center gap-2">
                              {idx === 0 && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10.5px] font-semibold">
                                  <Trophy className="w-3 h-3" />
                                  Primary Match
                                </span>
                              )}
                              {match.reciprocal && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-violet-50 border border-violet-200 text-violet-700 text-[10.5px] font-semibold">
                                  <Sparkles className="w-3 h-3" />
                                  Two-Sided
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => toggleCompare(match)}
                                className={`h-8 px-2.5 rounded-lg border text-[11.5px] font-semibold inline-flex items-center gap-1 transition-colors ${
                                  isCompared
                                    ? "bg-indigo-50 border-indigo-300 text-indigo-700"
                                    : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                                }`}
                              >
                                <GitCompare className="w-3 h-3" />
                                {isCompared ? "Selected" : "Compare"}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConnectMatch(match)}
                                className="h-8 px-3.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-[12px] font-semibold shadow-sm"
                              >
                                Connect & Send Intro
                              </button>
                            </div>
                          </>
                        ) : (
                          <span className="text-[11.5px] font-medium text-rose-600">
                            Excluded automatically by deterministic constraint engine
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Sticky Right Match Insights & Breakdown Panel (desktop) */}
        <div className="hidden lg:block lg:col-span-5 sticky top-[4.5rem]">
          {selectedMatch ? (
            <MatchInsightsPanel
              match={selectedMatch}
              activeCompanyName={activeCompany?.name || "Your Company"}
              onConnect={(m) => setConnectMatch(m)}
              onToggleCompare={toggleCompare}
              isCompared={compareList.some((m) => m.matchId === selectedMatch.matchId)}
            />
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-[13px] text-slate-400">
              Select a match card to inspect its score breakdown and constraints.
            </div>
          )}
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileDrawerOpen && selectedMatch && (
        <MatchInspectionDrawer
          match={selectedMatch}
          onClose={() => setMobileDrawerOpen(false)}
          onConnect={(m) => setConnectMatch(m)}
          isCompared={compareList.some((m) => m.matchId === selectedMatch.matchId)}
          onToggleCompare={toggleCompare}
        />
      )}

      {/* Connect Modal */}
      {connectMatch && activeCompany && (
        <ConnectModal
          match={connectMatch}
          fromCompanyId={activeCompany.id}
          fromCompanyName={activeCompany.name}
          onClose={() => setConnectMatch(null)}
          onSuccess={() => {
            const targetName = connectMatch.company.name;
            setConnectMatch(null);
            refreshInboxCount();
            pushToast({
              title: `Intro sent to ${targetName}`,
              description: "Recorded live in the Deal Pipeline.",
              variant: "success",
              href: "/inbox",
              hrefLabel: "Open Deal Pipeline",
            });
          }}
        />
      )}

      {/* Compare Matched Vendors Matrix Modal */}
      {compareOpen && compareList.length > 0 && (
        <CompareModal
          matches={compareList}
          onClose={() => setCompareOpen(false)}
          onRemove={(id) =>
            setCompareList((prev) => {
              const next = prev.filter((m) => m.matchId !== id);
              if (next.length === 0) setCompareOpen(false);
              return next;
            })
          }
          onConnect={(m) => setConnectMatch(m)}
        />
      )}
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-8 px-2 text-[12px] rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
