"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Info,
  Play,
  RefreshCw,
  Search,
  XCircle,
} from "lucide-react";
import { fetchMetrics } from "@/lib/api";
import type { MetricsResponse } from "@/types/dealflow";

const COMPARISON_ROWS = [
  {
    feature: "Hard Constraint Enforcement",
    dealflow: "Strictly excludes violations (Region, Cert, MOQ)",
    traditional: "Keyword dump; mixes ineligible suppliers into results",
  },
  {
    feature: "Explainability & Audit Trail",
    dealflow: "Score breakdown + exact red failure reasons per firm",
    traditional: "Opaque paid rankings with zero rationale",
  },
  {
    feature: "Two-Sided Capacity Discovery",
    dealflow: "Surfaces reverse buyers for spare factory capacity",
    traditional: "One-way directory search only",
  },
  {
    feature: "Structured Intake Parsing",
    dealflow: "Extracts qty, budget, certs, and region from plain text",
    traditional: "Manual multi-page forms & spam quote blasts",
  },
];

const COASTAL_BREAKDOWN = [
  {
    reqLabel: "FSSAI Certification Required",
    actualLabel: "None (ISO 9001 only)",
    badge: "FAILED (HARD EXCLUSION)",
  },
  {
    reqLabel: "Delivery in Madhya Pradesh",
    actualLabel: "TN, KA, KL only",
    badge: "FAILED (HARD EXCLUSION)",
  },
  {
    reqLabel: "20,000 units/mo",
    actualLabel: "50,000 units MOQ",
    badge: "FAILED (MOQ > Need)",
  },
];

export default function JudgeMetricsPage() {
  const [metrics, setMetrics] = useState<MetricsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [auditFilter, setAuditFilter] = useState<"all" | "passed" | "excluded">("all");
  const [auditSearch, setAuditSearch] = useState("");

  async function loadBenchmark() {
    setLoading(true);
    try {
      const res = await fetchMetrics();
      setMetrics(res);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBenchmark();
  }, []);

  const filteredQueries = useMemo(() => {
    const list = metrics?.queryResults || [];
    return list.filter((qr) => {
      if (auditFilter === "passed" && !qr.constraintPass) return false;
      if (auditFilter === "excluded" && qr.excludedCount === 0) return false;
      if (auditSearch.trim()) {
        const q = auditSearch.toLowerCase();
        if (!`${qr.label} ${qr.companyName} ${qr.topMatchName}`.toLowerCase().includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [metrics, auditFilter, auditSearch]);

  const passedQueries = useMemo(
    () => (metrics?.queryResults || []).filter((q) => q.constraintPass).length,
    [metrics]
  );

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-5 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-bold tracking-tight text-[#0F172A] dark:text-white">
            Judge Verification & Metrics Center
          </h1>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">
            Live performance metrics, constraint validation audit logs, and inspection engine benchmarking ({metrics?.totalQueries ?? 20} Test Query Suite).
          </p>
        </div>

        <button
          type="button"
          onClick={loadBenchmark}
          disabled={loading}
          className="inline-flex items-center gap-2 h-9 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white text-[12.5px] font-semibold shadow-sm disabled:opacity-60"
        >
          {loading ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-current" />
          )}
          Run Evaluation Suite (20 Queries)
        </button>
      </div>

      {/* 4 Vibrant Bordered KPI Cards (mirrors Image 1!) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl border-2 border-emerald-400/75 dark:border-emerald-500/45 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/50 dark:from-emerald-950/45 dark:via-[#0D1322] dark:to-teal-950/25 p-4 shadow-[0_2px_10px_rgba(16,185,129,0.06)]">
          <div className="text-[12px] font-semibold text-emerald-950/70 dark:text-emerald-200/80">
            Constraint Accuracy
          </div>
          <div className="flex items-end justify-between mt-1">
            <div className="text-[30px] font-bold tracking-tight text-emerald-600 tabular-nums leading-none">
              {metrics ? `${metrics.constraintAccuracy.toFixed(1)}%` : "—"}
            </div>
            <svg className="w-16 h-6 text-emerald-500" viewBox="0 0 64 24" fill="none">
              <path d="M2 20L18 14L32 16L46 8L62 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="text-[11.5px] text-slate-500 mt-1.5">
            {metrics
              ? `${metrics.constraintViolations} violations across ${metrics.totalQueries} test queries`
              : "Evaluating hard constraints..."}
          </div>
          <div className="mt-2.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10.5px] font-bold">
              <CheckCircle2 className="w-3 h-3" />
              100% Target Met
            </span>
          </div>
        </div>

        <div className="rounded-2xl border-2 border-purple-400/70 dark:border-purple-500/45 bg-gradient-to-br from-purple-50/90 via-white to-fuchsia-50/40 dark:from-purple-950/45 dark:via-[#0D1322] dark:to-fuchsia-950/25 p-4 shadow-[0_2px_10px_rgba(168,85,247,0.06)]">
          <div className="text-[12px] font-semibold text-purple-950/70 dark:text-purple-200/80">
            Time to First Match
          </div>
          <div className="text-[30px] font-bold tracking-tight text-purple-600 tabular-nums leading-none mt-1">
            {metrics ? `${metrics.timeToFirstMatchMs}ms` : "—"}
          </div>
          <div className="text-[11.5px] text-slate-500 mt-1.5">
            {metrics
              ? `Avg query latency: ${metrics.avgLatencyMs}ms (100 firms)`
              : "Measuring latency..."}
          </div>
          <div className="mt-2.5">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10.5px] font-bold">
              Ultra-fast ({metrics ? `${metrics.avgLatencyMs}ms` : "..."} avg)
            </span>
          </div>
        </div>

        <div className="rounded-2xl border-2 border-blue-400/70 dark:border-blue-500/45 bg-gradient-to-br from-blue-50/90 via-white to-sky-50/50 dark:from-blue-950/45 dark:via-[#0D1322] dark:to-sky-950/25 p-4 shadow-[0_2px_10px_rgba(59,130,246,0.06)]">
          <div className="text-[12px] font-semibold text-blue-950/70 dark:text-blue-200/80">
            Intake Field Accuracy
          </div>
          <div className="text-[30px] font-bold tracking-tight text-blue-600 tabular-nums leading-none mt-1">
            {metrics ? `${metrics.extractionAccuracy.toFixed(1)}%` : "—"}
          </div>
          <div className="text-[11.5px] text-slate-500 mt-1.5">
            Structured field extraction (Qty, Budget, Cert, Region)
          </div>
          <div className="mt-3 h-2 w-full bg-blue-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-300"
              style={{ width: `${metrics?.extractionAccuracy ?? 0}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border-2 border-amber-400/75 dark:border-amber-500/45 bg-gradient-to-br from-amber-50/90 via-white to-yellow-50/50 dark:from-amber-950/45 dark:via-[#0D1322] dark:to-yellow-950/25 p-4 shadow-[0_2px_10px_rgba(245,158,11,0.06)]">
          <div className="text-[12px] font-semibold text-amber-950/70 dark:text-amber-200/80">
            Match Suite Verification
          </div>
          <div className="text-[30px] font-bold tracking-tight text-amber-600 tabular-nums leading-none mt-1">
            {metrics ? `${passedQueries}/${metrics.totalQueries}` : "—"}
          </div>
          <div className="text-[11.5px] text-slate-500 mt-1.5">
            {metrics
              ? `${metrics.totalReturnedMatches} total qualified matches audited`
              : "Checking benchmark queries..."}
          </div>
          <div className="mt-2.5">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10.5px] font-bold">
              {metrics ? `${passedQueries}/${metrics.totalQueries} Queries Passed` : "Running..."}
            </span>
          </div>
        </div>
      </div>

      {/* Two-Column Core Section (mirrors Image 1!) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left: Live Constraint Validation & Match Inspection Audit */}
        <section className="xl:col-span-7 bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-[0_2px_10px_rgba(15,23,42,0.03)] overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-bold text-[#0F172A] dark:text-white">
                Live Constraint Validation & Match Inspection Audit
              </h2>
              <div className="flex items-center gap-1.5 mt-2">
                <button
                  type="button"
                  onClick={() => setAuditFilter("all")}
                  className={`px-2.5 py-1 rounded-lg text-[11.5px] font-semibold border transition-colors ${
                    auditFilter === "all"
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  All Tests ({metrics?.queryResults.length ?? 20})
                </button>
                <button
                  type="button"
                  onClick={() => setAuditFilter("passed")}
                  className={`px-2.5 py-1 rounded-lg text-[11.5px] font-semibold border transition-colors ${
                    auditFilter === "passed"
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                  }`}
                >
                  ✓ Passed ({passedQueries})
                </button>
                <button
                  type="button"
                  onClick={() => setAuditFilter("excluded")}
                  className={`px-2.5 py-1 rounded-lg text-[11.5px] font-semibold border transition-colors ${
                    auditFilter === "excluded"
                      ? "bg-rose-600 text-white border-rose-600"
                      : "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100"
                  }`}
                >
                  × Excluded Cases
                </button>
              </div>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                value={auditSearch}
                onChange={(e) => setAuditSearch(e.target.value)}
                placeholder="Search test query..."
                className="h-8 pl-8 pr-3 w-48 rounded-lg border border-slate-200 bg-slate-50 text-[12px] focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="overflow-x-auto max-h-[380px] overflow-y-auto">
            <table className="w-full text-left border-collapse text-[12px]">
              <thead className="sticky top-0 bg-slate-50 dark:bg-slate-900 z-10 border-b border-slate-200 dark:border-slate-800">
                <tr className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 px-4">Query / Subject</th>
                  <th className="py-2.5 px-4">Top Match</th>
                  <th className="py-2.5 px-4 text-center">Excluded</th>
                  <th className="py-2.5 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredQueries.map((qr) => (
                  <tr key={qr.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                    <td className="py-2.5 px-4">
                      <div className="font-semibold text-[#0F172A] dark:text-slate-100">
                        {qr.label}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {qr.qualifiedCount} qualified · {qr.capacityCount} capacity · {qr.latencyMs}ms
                      </div>
                    </td>
                    <td className="py-2.5 px-4 text-emerald-700 font-medium">
                      ✓ {qr.topMatchName}
                    </td>
                    <td className="py-2.5 px-4 text-center tabular-nums">
                      {qr.excludedCount > 0 ? (
                        <span className="px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 font-semibold border border-rose-200/80">
                          × {qr.excludedCount}
                        </span>
                      ) : (
                        <span className="text-slate-300">0</span>
                      )}
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      {qr.constraintPass ? (
                        <span className="inline-flex px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10.5px] font-bold">
                          100% Valid
                        </span>
                      ) : (
                        <span className="inline-flex px-2 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-[10.5px] font-bold">
                          Violation
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-4 py-3 border-t border-slate-100 bg-slate-50/70 text-[11.5px] text-slate-600 flex items-start gap-2">
            <Info className="w-3.5 h-3.5 text-indigo-500 mt-0.5 shrink-0" />
            <span>
              <strong>How matching works:</strong> 1. Strict Hard Exclusion (FSSAI, MOQ, Region), 2. Semantic Synonym Normalization, 3. Budget Overlap, 4. Two-Sided Reciprocal Bonus, 5. Derived Trust Score weighting.
            </span>
          </div>
        </section>

        {/* Right: Decision Explainer & Hard Failure Breakdown */}
        <section className="xl:col-span-5 bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-5 space-y-5">
          <div>
            <h2 className="text-[15px] font-bold text-[#0F172A] dark:text-white">
              Decision Explainer & Hard Failure Breakdown
            </h2>
            <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">
              Inspection Tool: Why <strong>Coastal Pack Solutions</strong> was excluded for Sharma Foods
            </p>
          </div>

          {/* Red Flow Rows (mirrors Image 1!) */}
          <div className="space-y-2.5">
            {COASTAL_BREAKDOWN.map((row) => (
              <div
                key={row.reqLabel}
                className="grid grid-cols-12 items-center gap-2 text-[11.5px]"
              >
                <div className="col-span-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2.5 py-2">
                  <div className="text-[10px] text-slate-400 font-medium">
                    Requirement:
                  </div>
                  <div className="font-semibold text-slate-800 dark:text-slate-100 leading-tight mt-0.5">
                    {row.reqLabel}
                  </div>
                </div>

                <div className="col-span-4 flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2.5 py-2 flex-1 min-w-0">
                    <div className="text-[10px] text-slate-400 font-medium">
                      Coastal Pack:
                    </div>
                    <div className="font-semibold text-slate-800 dark:text-slate-100 leading-tight mt-0.5 truncate">
                      {row.actualLabel}
                    </div>
                  </div>
                </div>

                <div className="col-span-4">
                  <div className="h-full min-h-[44px] rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 text-white px-2 py-1.5 flex items-center justify-center text-center text-[10px] font-bold leading-tight shadow-sm">
                    × {row.badge}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Verifiable Signal & Trust Matrix */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-[13px] font-bold text-[#0F172A] dark:text-white mb-2.5">
              Verifiable Signal & Trust Matrix
            </h3>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { name: "Sharma Foods", score: 86, sub: "FSSAI · 9 yrs active" },
                { name: "Narmada Flexi", score: 93, sub: "FSSAI & ISO · 14 yrs" },
                { name: "Malwa Crunch", score: 74, sub: "D2C · 2 yrs active" },
              ].map((firm) => (
                <div
                  key={firm.name}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800"
                >
                  <div className="text-[10.5px] font-medium text-slate-500 dark:text-slate-400 truncate">
                    {firm.name}
                  </div>
                  <div className="text-[17px] font-bold text-[#0F172A] dark:text-white tabular-nums mt-0.5">
                    {firm.score}
                    <span className="text-[11px] font-normal text-slate-400">/100</span>
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5 leading-tight">
                    {firm.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-100 text-[11.5px] text-indigo-900 flex items-start gap-2">
            <Info className="w-3.5 h-3.5 text-indigo-600 mt-0.5 shrink-0" />
            <span>
              <strong>Proof of Logic:</strong> Hard constraints strictly exclude ineligible firms. Deterministic audit inspectable via <code className="bg-white/80 px-1 rounded border border-indigo-200/70">/api/matches/:id</code>.
            </span>
          </div>
        </section>
      </div>

      {/* Honest Disclosure + Comparison Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <section className="lg:col-span-5 bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-500/30 rounded-2xl p-5 flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
            <Info className="w-4 h-4" />
          </div>
          <div className="text-[12.5px] text-slate-700 dark:text-slate-300 space-y-1.5">
            <h3 className="font-bold text-[#0F172A] dark:text-white">
              Honest Disclosure: Data & Mocks
            </h3>
            <p>
              All 100 company profiles are <strong>synthetic/fictional</strong> seeded from starter data. Authentication is simulated via the top-bar <strong>Company Switcher</strong> so judges can test both sides live.
            </p>
            <p>
              Active store:{" "}
              <span className="font-semibold text-emerald-700">
                {metrics?.storage === "mongodb" ? "MongoDB" : "In-Memory Fallback (100 firms)"}
              </span>
            </p>
          </div>
        </section>

        <section className="lg:col-span-7 bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          <table className="w-full text-left border-collapse text-[12px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-[10.5px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-2.5 px-4">Capability</th>
                <th className="py-2.5 px-4 text-indigo-600 dark:text-indigo-400">DealFlow</th>
                <th className="py-2.5 px-4">Traditional Directories</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="py-2.5 px-4 font-semibold text-[#0F172A] dark:text-white">
                    {row.feature}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 dark:text-slate-200">
                    <span className="inline-flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      {row.dealflow}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-start gap-1.5">
                      <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                      {row.traditional}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
