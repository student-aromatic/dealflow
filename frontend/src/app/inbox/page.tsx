"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  Inbox,
  LayoutGrid,
  List,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import { useCompany } from "@/context/CompanyContext";
import { fetchConnections, updateConnectionStatus } from "@/lib/api";
import type { ConnectionRecord } from "@/types/dealflow";

const STAGES: Array<{
  key: ConnectionRecord["status"];
  title: string;
  colClass: string;
  pillClass: string;
}> = [
  {
    key: "Requested",
    title: "Requested",
    colClass:
      "bg-blue-50/70 border-blue-200 dark:bg-gradient-to-b dark:from-blue-950/40 dark:via-[#0E162B]/90 dark:to-[#0C1222]/90 dark:border-blue-500/35 dark:shadow-[0_0_25px_rgba(59,130,246,0.08)]",
    pillClass: "bg-blue-100 text-blue-700 border border-blue-200 dark:bg-blue-500/20 dark:text-blue-300 dark:border-blue-400/40",
  },
  {
    key: "In Discussion",
    title: "In Discussion",
    colClass:
      "bg-purple-50/70 border-purple-200 dark:bg-gradient-to-b dark:from-purple-950/40 dark:via-[#151029]/90 dark:to-[#100D1E]/90 dark:border-purple-500/35 dark:shadow-[0_0_25px_rgba(168,85,247,0.08)]",
    pillClass: "bg-purple-100 text-purple-700 border border-purple-200 dark:bg-purple-500/20 dark:text-purple-300 dark:border-purple-400/40",
  },
  {
    key: "Closed",
    title: "Closed Won / Partnership",
    colClass:
      "bg-emerald-50/70 border-emerald-200 dark:bg-gradient-to-b dark:from-emerald-950/40 dark:via-[#0B1F1C]/90 dark:to-[#0A1816]/90 dark:border-emerald-500/35 dark:shadow-[0_0_25px_rgba(16,185,129,0.08)]",
    pillClass: "bg-emerald-100 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-400/40",
  },
];

export default function DealPipelinePage() {
  const { activeCompany, activeCompanyId, pushToast, refreshInboxCount } =
    useCompany();

  const [subView, setSubView] = useState<"incoming" | "sent">("incoming");
  const [layout, setLayout] = useState<"kanban" | "list">("kanban");
  const [incoming, setIncoming] = useState<ConnectionRecord[]>([]);
  const [sent, setSent] = useState<ConnectionRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!activeCompanyId) return;
    setLoading(true);
    try {
      const res = await fetchConnections(activeCompanyId);
      setIncoming(res.incoming);
      setSent(res.sent);
    } catch (err) {
      pushToast({
        title: "Failed to load pipeline",
        description: err instanceof Error ? err.message : "Backend unreachable",
        variant: "error",
      });
    } finally {
      setLoading(false);
    }
  }, [activeCompanyId, pushToast]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleStatusChange(
    id: string,
    nextStatus: ConnectionRecord["status"]
  ) {
    try {
      await updateConnectionStatus(id, nextStatus);
      setIncoming((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status: nextStatus } : c))
      );
      setSent((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status: nextStatus } : c))
      );
      refreshInboxCount();
      pushToast({
        title: `Moved to ${nextStatus}`,
        description: "Deal pipeline stage updated live.",
        variant: "success",
      });
    } catch (err) {
      pushToast({
        title: "Status update failed",
        description: err instanceof Error ? err.message : "Please try again",
        variant: "error",
      });
    }
  }

  const activeList = subView === "incoming" ? incoming : sent;
  const allActive = useMemo(() => [...incoming, ...sent], [incoming, sent]);
  const avgFit = useMemo(() => {
    if (allActive.length === 0) return 0;
    return Math.round(
      allActive.reduce((s, c) => s + (c.matchScore || 0), 0) / allActive.length
    );
  }, [allActive]);

  const successRate = useMemo(() => {
    if (allActive.length === 0) return 0;
    const progressed = allActive.filter((c) => c.status !== "Requested").length;
    return Math.round((progressed / allActive.length) * 100);
  }, [allActive]);

  return (
    <div className="max-w-[1460px] mx-auto px-6 py-6 space-y-5 min-h-[calc(100vh-3.5rem)]">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-[22px] font-bold tracking-tight text-[#0F172A] dark:text-white">
              Deal Pipeline & Connections
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-200 dark:bg-gradient-to-r dark:from-amber-500/20 dark:to-orange-500/20 dark:text-amber-300 dark:border-amber-400/35">
              B2B DealFlow Engine
            </span>
          </div>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">
            Tracking live introductions for{" "}
            <span className="font-semibold text-indigo-600 dark:text-indigo-300">
              {activeCompany?.name || "active company"}
            </span>
            . Switch companies in the top bar to inspect counterpart inboxes live.
          </p>
        </div>

        <Link
          href="/matches"
          className="inline-flex items-center gap-1.5 h-9 px-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 text-white text-[12.5px] font-semibold shadow-[0_0_18px_rgba(99,102,241,0.35)] transition-all"
        >
          Find New Matches
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* 3 Glowing Neon KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:border dark:border-indigo-400/40 dark:bg-gradient-to-br dark:from-indigo-600/30 dark:via-[#171A38] dark:to-[#11152A] p-5 dark:shadow-[0_0_30px_rgba(99,102,241,0.16)] flex items-center justify-between">
          <div>
            <div className="text-[12px] font-medium text-indigo-700 dark:text-indigo-200/80">
              Active Deals
            </div>
            <div className="text-[32px] font-bold text-[#0F172A] dark:text-white tabular-nums mt-1 leading-none">
              {allActive.length}
            </div>
            <div className="text-[11px] text-indigo-600/80 dark:text-indigo-300/70 mt-1.5">
              {incoming.length} incoming · {sent.length} sent
            </div>
          </div>
          <svg className="w-24 h-12 text-indigo-500 dark:text-purple-400" viewBox="0 0 96 44" fill="none">
            <path d="M4 38L24 30L46 32L68 18L92 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="92" cy="6" r="4" fill="#A855F7" />
          </svg>
        </div>

        <div className="rounded-2xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:border dark:border-emerald-400/40 dark:bg-gradient-to-br dark:from-emerald-600/25 dark:via-[#0F2420] dark:to-[#0B1716] p-5 dark:shadow-[0_0_30px_rgba(16,185,129,0.14)] flex items-center gap-4">
          <div className="relative w-14 h-14 shrink-0">
            <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
              <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(16,185,129,0.2)" strokeWidth="5" />
              <circle
                cx="28"
                cy="28"
                r="22"
                fill="none"
                stroke="#10B981"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 22}
                strokeDashoffset={2 * Math.PI * 22 * (1 - Math.max(0.15, (avgFit || 88) / 100))}
              />
            </svg>
          </div>
          <div>
            <div className="text-[12px] font-medium text-emerald-700 dark:text-emerald-200/80">
              Avg Match Fit Score
            </div>
            <div className="text-[32px] font-bold text-[#0F172A] dark:text-white tabular-nums mt-0.5 leading-none">
              {avgFit || 88}%
            </div>
            <div className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1.5 font-medium">
              {successRate}% progressed past Requested
            </div>
          </div>
        </div>

        <div className="rounded-2xl border-2 border-amber-200 bg-gradient-to-br from-amber-50 via-white to-orange-50 dark:border dark:border-amber-400/40 dark:bg-gradient-to-br dark:from-amber-600/30 dark:via-[#281A14] dark:to-[#171110] p-5 dark:shadow-[0_0_30px_rgba(245,158,11,0.14)]">
          <div className="text-[12px] font-medium text-amber-800 dark:text-amber-200/80">
            Closed Won Partnerships
          </div>
          <div className="text-[32px] font-bold text-[#0F172A] dark:text-white tabular-nums mt-1 leading-none">
            {allActive.filter((c) => c.status === "Closed").length}
          </div>
          <div className="text-[11px] text-amber-700 dark:text-amber-300/80 mt-1.5">
            Avg. cycle velocity · 11 Days (benchmark)
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/70">
          <button
            type="button"
            onClick={() => setSubView("incoming")}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold transition-all ${
              subView === "incoming"
                ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <Inbox className="w-3.5 h-3.5" />
            Incoming Requests
            <span className="px-1.5 py-0.5 rounded-full bg-white/20 text-[10.5px] font-bold tabular-nums">
              {incoming.length}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setSubView("sent")}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold transition-all ${
              subView === "sent"
                ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <Send className="w-3.5 h-3.5" />
            Sent Requests
            <span className="px-1.5 py-0.5 rounded-full bg-white/20 text-[10.5px] font-bold tabular-nums">
              {sent.length}
            </span>
          </button>
        </div>

        <div className="inline-flex p-0.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/70">
          <button
            type="button"
            onClick={() => setLayout("kanban")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[12px] font-medium ${
              layout === "kanban"
                ? "bg-slate-100 dark:bg-slate-800 text-[#0F172A] dark:text-white"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            Kanban
          </button>
          <button
            type="button"
            onClick={() => setLayout("list")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[12px] font-medium ${
              layout === "list"
                ? "bg-slate-100 dark:bg-slate-800 text-[#0F172A] dark:text-white"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <List className="w-3.5 h-3.5" />
            List
          </button>
        </div>
      </div>

      {/* Pipeline Board */}
      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {STAGES.map((s) => (
            <div
              key={s.key}
              className="h-64 rounded-2xl bg-slate-900/60 border border-slate-800 animate-pulse"
            />
          ))}
        </div>
      ) : layout === "kanban" ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
          {STAGES.map((stage) => {
            const items = activeList.filter((c) => c.status === stage.key);
            return (
              <section
                key={stage.key}
                className={`rounded-2xl border p-4 space-y-3 min-h-[340px] ${stage.colClass}`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[12px] font-bold ${stage.pillClass}`}
                  >
                    {stage.title} ({items.length})
                  </span>
                </div>

                {items.length === 0 ? (
                  <div className="border border-dashed border-slate-700/80 rounded-xl p-8 text-center text-[12px] text-slate-500">
                    No deals in {stage.key.toLowerCase()}.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {items.map((conn) => (
                      <DarkDealCard
                        key={conn.id}
                        conn={conn}
                        subView={subView}
                        onStatusChange={handleStatusChange}
                      />
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      ) : activeList.length === 0 ? (
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-12 text-center">
          <Building2 className="w-8 h-8 text-slate-600 mx-auto mb-2" />
          <div className="text-[14px] font-semibold text-white">
            No {subView} requests for {activeCompany?.name}
          </div>
          <p className="text-[12.5px] text-slate-400 mt-1">
            Send an introduction from Match Explorer to start a live deal thread.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {activeList.map((conn) => (
            <DarkDealCard
              key={conn.id}
              conn={conn}
              subView={subView}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function DarkDealCard({
  conn,
  subView,
  onStatusChange,
}: {
  conn: ConnectionRecord;
  subView: "incoming" | "sent";
  onStatusChange: (id: string, status: ConnectionRecord["status"]) => void;
}) {
  const title =
    subView === "incoming"
      ? `${conn.fromCompanyName} → You`
      : `You → ${conn.toCompanyName}`;
  const location =
    subView === "incoming" ? conn.fromLocation : conn.toLocation;

  const fitStyle =
    conn.status === "Closed"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-400/50 dark:shadow-[0_0_12px_rgba(16,185,129,0.25)]"
      : conn.matchScore >= 90
        ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/40"
        : conn.matchScore >= 85
          ? "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/40"
          : "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/40";

  return (
    <article className="rounded-xl bg-white dark:bg-[#0B1222]/90 border border-slate-200 dark:border-slate-700/70 hover:border-indigo-300 dark:hover:border-indigo-400/50 p-4 space-y-2.5 transition-all shadow-sm dark:shadow-none">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="text-[14px] font-bold text-[#0F172A] dark:text-white leading-snug">
            {title}
          </div>
          <div className="flex items-center gap-1.5 text-[11.5px] text-slate-500 dark:text-slate-400 mt-0.5">
            <MapPin className="w-3 h-3 text-slate-400 dark:text-slate-500" />
            <span>{location}</span>
          </div>
        </div>
        <span
          className={`shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-bold border tabular-nums ${fitStyle}`}
        >
          {conn.matchScore}% Match Fit
        </span>
      </div>

      {/* Constraint Chips */}
      {conn.passedConstraints?.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {conn.passedConstraints.slice(0, 3).map((label, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 dark:bg-emerald-500/15 dark:border-emerald-400/30 dark:text-emerald-300 text-[10.5px] font-medium"
            >
              <Check className="w-2.5 h-2.5" />
              {label}
            </span>
          ))}
        </div>
      )}

      {/* Match Reason Summary */}
      <div className="text-[12px] text-slate-700 dark:text-slate-300 leading-relaxed">
        <span className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-300 font-semibold mr-1">
          <Sparkles className="w-3 h-3" />
          Match:
        </span>
        {conn.matchReason}
      </div>

      <p className="text-[11.5px] text-slate-500 dark:text-slate-400 line-clamp-2 bg-slate-50 dark:bg-slate-900/70 rounded-lg px-2.5 py-2 border border-slate-200/80 dark:border-slate-800">
        “{conn.message}”
      </p>

      {/* Bottom Action Row */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
        {subView === "incoming" && conn.status === "Requested" ? (
          <button
            type="button"
            onClick={() => onStatusChange(conn.id, "In Discussion")}
            className="h-7 px-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 text-white text-[11.5px] font-semibold shadow-sm"
          >
            Accept Request
          </button>
        ) : (
          <span className="text-[11px] font-medium text-slate-500">
            {conn.status === "Closed" ? "✓ Contract Active" : "Update stage"}
          </span>
        )}

        <select
          aria-label="Update deal status"
          value={conn.status}
          onChange={(e) =>
            onStatusChange(conn.id, e.target.value as ConnectionRecord["status"])
          }
          className="h-7 px-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11.5px] font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-400 cursor-pointer"
        >
          {STAGES.map((s) => (
            <option key={s.key} value={s.key}>
              {s.key}
            </option>
          ))}
        </select>
      </div>
    </article>
  );
}
