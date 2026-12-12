"use client";

import React from "react";
import {
  ArrowRight,
  Ban,
  Building2,
  Check,
  CheckCircle2,
  GitCompare,
  MapPin,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import type { MatchRecord } from "@/types/dealflow";

export function MatchScoreRing({
  score,
  size = "md",
}: {
  score: number;
  size?: "md" | "lg";
}) {
  const isLg = size === "lg";
  const box = isLg ? "w-16 h-16" : "w-12 h-12";
  const radius = isLg ? 25 : 18;
  const vb = isLg ? 60 : 44;
  const c = vb / 2;
  const strokeW = isLg ? 5 : 3.5;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, score));
  const offset = circumference - (clamped / 100) * circumference;

  const stroke =
    clamped >= 88
      ? "#10B981"
      : clamped >= 78
        ? "#06B6D4"
        : clamped >= 65
          ? "#F59E0B"
          : "#4F46E5";

  return (
    <div className={`relative ${box} flex items-center justify-center shrink-0`}>
      <svg className={`${box} -rotate-90`} viewBox={`0 0 ${vb} ${vb}`}>
        <circle
          cx={c}
          cy={c}
          r={radius}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth={strokeW}
        />
        <circle
          cx={c}
          cy={c}
          r={radius}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeW}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute flex flex-col items-center leading-none">
        <span
          className={`${isLg ? "text-[15px]" : "text-[12px]"} font-bold text-[#0F172A] dark:text-white tabular-nums`}
        >
          {clamped}%
        </span>
        {isLg && (
          <span className="text-[9px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
            Match Fit
          </span>
        )}
      </div>
    </div>
  );
}

/**
 * Inline right-hand Match Insights & Breakdown panel (mirrors Image 3!)
 */
export function MatchInsightsPanel({
  match,
  activeCompanyName,
  onConnect,
  onToggleCompare,
  isCompared,
  onClose,
}: {
  match: MatchRecord;
  activeCompanyName: string;
  onConnect: (match: MatchRecord) => void;
  onToggleCompare: (match: MatchRecord) => void;
  isCompared: boolean;
  onClose?: () => void;
}) {
  const isExcluded = match.failedReasons && match.failedReasons.length > 0;
  const b = match.scoreBreakdown;

  const pct = (val: number, max: number) =>
    Math.min(100, Math.round((val / Math.max(1, max)) * 100));

  const bars = [
    {
      label: `Semantic Match`,
      value: `${pct(b.semanticFit, b.semanticMax)}%`,
      width: pct(b.semanticFit, b.semanticMax),
      gradient: "from-blue-500 to-cyan-400",
    },
    {
      label: `Certification Check`,
      value: isExcluded
        ? "FAILED"
        : `${pct(b.certificationMatch, b.certificationMax)}%`,
      width: isExcluded ? 100 : pct(b.certificationMatch, b.certificationMax),
      gradient: isExcluded
        ? "from-rose-500 to-pink-500"
        : "from-emerald-500 to-teal-400",
    },
    {
      label: `Logistics & Region`,
      value: `${pct(b.regionMatch, b.regionMax)}%`,
      width: pct(b.regionMatch, b.regionMax),
      gradient: "from-violet-500 to-purple-400",
    },
    {
      label: `Budget & MOQ Fit`,
      value: `${pct(b.budgetOverlap, b.budgetMax)}%`,
      width: pct(b.budgetOverlap, b.budgetMax),
      gradient: "from-amber-500 to-orange-400",
    },
    {
      label: `Company Trust (${match.company.years_active} yrs)`,
      value: `${match.trustScore}%`,
      width: match.trustScore,
      gradient: "from-sky-500 to-blue-600",
    },
  ];

  return (
    <div className="bg-white dark:bg-[#0D1322] border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-[0_4px_20px_rgba(15,23,42,0.05)] overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between gap-2 bg-gradient-to-r from-slate-50 to-white dark:from-slate-900 dark:to-[#0D1322]">
        <div>
          <h3 className="text-[14.5px] font-bold text-[#0F172A] dark:text-white">
            Match Insights & Breakdown
          </h3>
          <div className="flex items-center gap-2 mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">
              {match.company.name}
            </span>
            <span>·</span>
            <span>
              {match.company.city}, {match.company.state_code}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isExcluded ? (
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300">
              Excluded
            </span>
          ) : (
            <span className="text-[13px] font-bold text-slate-800 dark:text-slate-100 tabular-nums">
              {match.matchScore}% Score
            </span>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="p-5 space-y-4">
        {/* Gradient Progress Bars */}
        <div className="space-y-3">
          {bars.map((bar) => (
            <div key={bar.label} className="space-y-1">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-medium text-slate-700 dark:text-slate-300">{bar.label}</span>
                <span
                  className={`font-bold tabular-nums ${
                    bar.value === "FAILED" ? "text-rose-600 dark:text-rose-400" : "text-slate-800 dark:text-slate-100"
                  }`}
                >
                  {bar.value}
                </span>
              </div>
              <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${bar.gradient} transition-all duration-300`}
                  style={{ width: `${Math.max(4, bar.width)}%` }}
                />
              </div>
            </div>
          ))}

          {/* Reciprocal Bonus Row */}
          <div className="flex items-center justify-between pt-1 text-[12px]">
            <span className="font-medium text-slate-700">
              Two-Sided Reciprocal Bonus
            </span>
            <span
              className={`px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                match.reciprocal
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-slate-100 text-slate-500"
              }`}
            >
              {match.reciprocal ? `+${b.reciprocalBonus} pts mutual fit` : "0 pts"}
            </span>
          </div>
        </div>

        {/* Hard Failure Audit Box when Excluded */}
        {isExcluded && (
          <div className="p-3.5 rounded-xl bg-rose-50/80 border border-rose-200 space-y-2">
            <div className="text-[12px] font-bold text-rose-700 flex items-center gap-1.5">
              <Ban className="w-3.5 h-3.5" />
              Excluded: {match.failedReasons.length} Hard Constraint Violation(s)
            </div>
            {match.failedReasons.map((r, i) => (
              <div
                key={i}
                className="bg-white border border-rose-200/80 rounded-lg px-2.5 py-2 text-[11.5px]"
              >
                <div className="font-semibold text-rose-700">{r.label}</div>
                <div className="text-slate-600 mt-0.5">{r.detail}</div>
              </div>
            ))}
          </div>
        )}

        {/* Side-by-Side Tinted Need vs Offer Card */}
        <div className="grid grid-cols-2 gap-2.5 p-3 rounded-xl bg-gradient-to-br from-blue-50/80 via-indigo-50/50 to-purple-50/70 dark:from-indigo-950/40 dark:via-slate-900/70 dark:to-purple-950/30 border border-indigo-100 dark:border-indigo-500/25">
          <div className="space-y-1">
            <div className="text-[10.5px] font-bold text-indigo-700 dark:text-indigo-300 uppercase tracking-wide">
              {match.matchType === "need" ? `${activeCompanyName} Need` : "Buyer Need"}
            </div>
            <div className="text-[11.5px] font-semibold text-slate-900 dark:text-white leading-snug">
              {match.requirement.title}
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-300">
              {match.requirement.quantity} · {match.requirement.region}
            </div>
            <div className="text-[10.5px] text-emerald-700 dark:text-emerald-400 font-medium">
              {match.requirement.certifications.length
                ? `✓ ${match.requirement.certifications.join(", ")}`
                : "No cert required"}
            </div>
          </div>
          <div className="space-y-1 border-l border-indigo-200/60 dark:border-indigo-500/25 pl-2.5">
            <div className="text-[10.5px] font-bold text-purple-700 dark:text-purple-300 uppercase tracking-wide">
              {match.matchType === "need" ? `${match.company.name} Offer` : "Your Offer"}
            </div>
            <div className="text-[11.5px] font-semibold text-slate-900 dark:text-white leading-snug">
              {match.capability.title}
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-300">
              MOQ {match.capability.minOrder} · {match.capability.price}
            </div>
            <div className="text-[10.5px] text-emerald-700 dark:text-emerald-400 font-medium">
              {match.capability.certifications.length
                ? `✓ ${match.capability.certifications.join(", ")}`
                : "No certs listed"}
            </div>
          </div>
        </div>

        {/* AI Intro Preview + Primary Action */}
        {!isExcluded && (
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-700 dark:text-slate-200">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                AI Intro Message Ready
              </span>
              <button
                type="button"
                onClick={() => onToggleCompare(match)}
                className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-md border transition-colors ${
                  isCompared
                    ? "bg-indigo-50 dark:bg-indigo-500/20 border-indigo-300 dark:border-indigo-500/40 text-indigo-700 dark:text-indigo-300"
                    : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {isCompared ? <Check className="w-3 h-3" /> : <GitCompare className="w-3 h-3" />}
                {isCompared ? "In Compare" : "Compare"}
              </button>
            </div>
            <p className="text-[11.5px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
              {match.whyMatched}. Click below to review specs and send a tailored B2B introduction.
            </p>
            <button
              type="button"
              onClick={() => onConnect(match)}
              className="w-full h-9 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-[12.5px] font-semibold shadow-sm inline-flex items-center justify-center gap-1.5 transition-all"
            >
              Send Connection Request
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Legacy slide-over drawer wrapper for mobile / narrow viewports
 */
export function MatchInspectionDrawer({
  match,
  onClose,
  onConnect,
  isCompared,
  onToggleCompare,
}: {
  match: MatchRecord;
  onClose: () => void;
  onConnect: (match: MatchRecord) => void;
  isCompared: boolean;
  onToggleCompare: (match: MatchRecord) => void;
}) {
  return (
    <div className="fixed inset-0 z-40 flex justify-end lg:hidden">
      <div
        className="fixed inset-0 bg-slate-900/25 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <aside className="relative w-full max-w-md bg-white h-full border-l border-slate-200 shadow-2xl overflow-y-auto animate-slide-in-right">
        <div className="p-3 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[12px] font-semibold text-slate-600">
            <Building2 className="w-4 h-4 text-indigo-600" />
            Match Inspection
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4">
          <MatchInsightsPanel
            match={match}
            activeCompanyName="Your Company"
            onConnect={onConnect}
            onToggleCompare={onToggleCompare}
            isCompared={isCompared}
          />
        </div>
        <div className="px-4 pb-4 flex items-center gap-2 text-[11px] text-slate-400">
          <MapPin className="w-3 h-3" />
          <span>{match.company.city}, {match.company.state}</span>
          <ShieldCheck className="w-3 h-3 ml-2 text-emerald-500" />
          <span>Hard constraints verified</span>
        </div>
      </aside>
    </div>
  );
}
