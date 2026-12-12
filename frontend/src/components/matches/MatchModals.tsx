"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Ban,
  CheckCircle2,
  Send,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import type { MatchRecord } from "@/types/dealflow";
import { createConnectionRequest, generateIntro } from "@/lib/api";

export function ConnectModal({
  match,
  fromCompanyId,
  fromCompanyName,
  onClose,
  onSuccess,
}: {
  match: MatchRecord;
  fromCompanyId: string;
  fromCompanyName: string;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [message, setMessage] = useState("");
  const [generating, setGenerating] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setGenerating(true);
    generateIntro({
      fromCompanyId,
      toCompanyId: match.company.id,
      matchType: match.matchType,
      requirement: match.requirement,
      capability: match.capability,
    })
      .then((res) => {
        if (active) setMessage(res.message);
      })
      .catch(() => {
        if (active) {
          setMessage(
            `Hi ${match.company.name} team,\n\nWe matched on DealFlow (${match.matchScore}% fit) for ${match.requirement.title}. Would you be open to sharing pricing and lead times?\n\nBest regards,\n${fromCompanyName}`
          );
        }
      })
      .finally(() => {
        if (active) setGenerating(false);
      });
    return () => {
      active = false;
    };
  }, [fromCompanyId, fromCompanyName, match]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;
    setSubmitting(true);
    setError(null);
    try {
      await createConnectionRequest({
        fromCompanyId,
        toCompanyId: match.company.id,
        matchType: match.matchType,
        matchScore: match.matchScore,
        matchReason: match.whyMatched,
        matchedItem: `${match.requirement.title} ↔ ${match.capability.title}`,
        passedConstraints: match.passedConstraints.map((c) => c.label),
        message,
      });
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send request");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-slate-900/35 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden animate-fade-in-up">
        <div className="px-5 py-4 border-b border-slate-100 bg-gradient-to-r from-indigo-50/70 via-white to-purple-50/60 flex items-center justify-between">
          <div>
            <h2 className="text-[16px] font-bold text-[#0F172A]">
              Connect with {match.company.name}
            </h2>
            <p className="text-[12px] text-slate-500 mt-0.5">
              {match.matchScore}% Fit · {match.company.city}, {match.company.state_code} · Sends live request to Deal Pipeline
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="p-3 rounded-xl bg-indigo-50/60 border border-indigo-100 text-[12px] text-slate-700">
            <div className="flex items-center gap-1.5 font-semibold text-indigo-700 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              Pre-filled Match Context
            </div>
            <p className="leading-relaxed">{match.whyMatched}</p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[12px] font-semibold text-slate-700">
                Editable B2B Intro Message
              </label>
              {generating && (
                <span className="text-[11px] text-indigo-600 font-medium">
                  Drafting intro...
                </span>
              )}
            </div>
            <textarea
              rows={7}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-[13px] leading-relaxed text-[#0F172A] focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          {error && (
            <div className="text-[12px] text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
              {error}
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[13px] font-medium text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting || !message.trim()}
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 text-white text-[13px] font-semibold shadow-sm"
            >
              <Send className="w-3.5 h-3.5" />
              {submitting ? "Sending..." : "Send Intro Request"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/**
 * Gorgeous Side-by-Side Compare Matched Vendors matrix (mirrors Image 2!)
 */
export function CompareModal({
  matches,
  onClose,
  onRemove,
  onConnect,
}: {
  matches: MatchRecord[];
  onClose: () => void;
  onRemove: (matchId: string) => void;
  onConnect: (match: MatchRecord) => void;
}) {
  const topQualified =
    matches.find((m) => !m.failedReasons || m.failedReasons.length === 0) || null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative w-full max-w-5xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden animate-fade-in-up flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
          <div>
            <h2 className="text-[18px] font-bold tracking-tight text-[#0F172A]">
              Compare Matched Vendors
            </h2>
            <p className="text-[12.5px] text-slate-500 mt-0.5">
              Side-by-side evaluation against hard constraints, pricing overlap, and verifiable trust signals.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-8 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[12px] font-medium text-slate-600 inline-flex items-center gap-1.5"
          >
            <X className="w-3.5 h-3.5" />
            Close
          </button>
        </div>

        {/* Comparison Matrix Table */}
        <div className="overflow-auto flex-1 p-5">
          <table className="w-full text-left border-separate border-spacing-0 rounded-xl overflow-hidden border border-slate-200">
            <thead>
              <tr>
                <th className="py-4 px-4 text-[12px] font-semibold text-slate-500 bg-slate-50 border-b border-r border-slate-200 w-44 align-top">
                  Vendor Profile
                </th>
                {matches.map((m, idx) => {
                  const isExcluded = m.failedReasons && m.failedReasons.length > 0;
                  const isBest = !isExcluded && idx === 0;
                  return (
                    <th
                      key={m.matchId}
                      className={`py-4 px-4 align-top border-b border-r last:border-r-0 border-slate-200 min-w-[230px] ${
                        isExcluded
                          ? "bg-rose-50/80"
                          : isBest
                            ? "bg-emerald-50/75"
                            : "bg-white"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-[14.5px] font-bold text-[#0F172A]">
                            {m.company.name}
                          </div>
                          <div className="text-[11.5px] font-normal text-slate-500 mt-0.5">
                            {m.company.city}, {m.company.state_code} · {m.company.years_active} yrs
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(m.matchId)}
                          className="text-slate-400 hover:text-rose-600 p-0.5"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center gap-2 flex-wrap">
                        {isExcluded ? (
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-500 text-white">
                            EXCLUDED (0% Fit)
                          </span>
                        ) : (
                          <span
                            className={`px-2 py-0.5 rounded-full text-[11px] font-bold text-white ${
                              isBest ? "bg-emerald-600" : "bg-blue-600"
                            }`}
                          >
                            {m.matchScore}% Match Fit
                          </span>
                        )}
                      </div>

                      <div className="text-[11px] font-normal text-slate-600 mt-1.5">
                        Trust: <strong>{m.trustScore}/100</strong> ·{" "}
                        {m.company.certifications.length
                          ? m.company.certifications.join(" & ")
                          : "No certs"}
                      </div>

                      <div className="mt-3">
                        {isExcluded ? (
                          <div className="w-full h-8 rounded-lg bg-rose-100 border border-rose-200 text-rose-700 text-[11.5px] font-semibold flex items-center justify-center">
                            Excluded: {m.failedReasons.length} Violation(s)
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onConnect(m);
                            }}
                            className={`w-full h-8 rounded-lg text-[12px] font-semibold transition-all ${
                              isBest
                                ? "bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white shadow-sm"
                                : "bg-white border border-slate-300 hover:bg-slate-50 text-slate-800"
                            }`}
                          >
                            {isBest ? "Send Connection Request" : "Connect"}
                          </button>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="text-[12.5px]">
              {/* Hard Constraints Check */}
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-700 bg-slate-50/60 border-b border-r border-slate-200 align-top">
                  Hard Constraints Check
                </td>
                {matches.map((m, idx) => {
                  const isExcluded = m.failedReasons && m.failedReasons.length > 0;
                  const isBest = !isExcluded && idx === 0;
                  return (
                    <td
                      key={m.matchId}
                      className={`py-3.5 px-4 border-b border-r last:border-r-0 border-slate-200 align-top space-y-1.5 ${
                        isExcluded
                          ? "bg-rose-50/40"
                          : isBest
                            ? "bg-emerald-50/40"
                            : "bg-white"
                      }`}
                    >
                      {isExcluded
                        ? m.failedReasons.map((r, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-1.5 text-rose-700 text-[12px]"
                            >
                              <XCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                              <span>{r.label}</span>
                            </div>
                          ))
                        : m.passedConstraints.map((c, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-1.5 text-emerald-700 text-[12px]"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                              <span>{c.label}</span>
                            </div>
                          ))}
                      <div className="pt-1">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                            isExcluded
                              ? "bg-rose-500 text-white"
                              : "bg-emerald-600 text-white"
                          }`}
                        >
                          {isExcluded
                            ? `${m.failedReasons.length} Failures`
                            : isBest
                              ? "All Passed"
                              : "Passed"}
                        </span>
                      </div>
                    </td>
                  );
                })}
              </tr>

              {/* Offered Product / Service */}
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-700 bg-slate-50/60 border-b border-r border-slate-200 align-top">
                  Offered Product / Service
                </td>
                {matches.map((m, idx) => {
                  const isExcluded = m.failedReasons && m.failedReasons.length > 0;
                  const isBest = !isExcluded && idx === 0;
                  return (
                    <td
                      key={m.matchId}
                      className={`py-3.5 px-4 border-b border-r last:border-r-0 border-slate-200 text-slate-700 align-top ${
                        isExcluded
                          ? "bg-rose-50/40"
                          : isBest
                            ? "bg-emerald-50/40"
                            : "bg-white"
                      }`}
                    >
                      {m.capability.title}
                    </td>
                  );
                })}
              </tr>

              {/* Unit Price & Budget */}
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-700 bg-slate-50/60 border-b border-r border-slate-200 align-top">
                  Unit Price & Budget
                </td>
                {matches.map((m, idx) => {
                  const isExcluded = m.failedReasons && m.failedReasons.length > 0;
                  const isBest = !isExcluded && idx === 0;
                  return (
                    <td
                      key={m.matchId}
                      className={`py-3.5 px-4 border-b border-r last:border-r-0 border-slate-200 align-top ${
                        isExcluded
                          ? "bg-rose-50/40"
                          : isBest
                            ? "bg-emerald-50/40"
                            : "bg-white"
                      }`}
                    >
                      <div className="font-semibold text-[#0F172A]">
                        {m.capability.price}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {isExcluded
                          ? "Low cost, but fails hard constraints"
                          : m.budgetAlignment.label}
                      </div>
                    </td>
                  );
                })}
              </tr>

              {/* MOQ */}
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-700 bg-slate-50/60 border-b border-r border-slate-200 align-top">
                  Min. Order Quantity
                </td>
                {matches.map((m, idx) => {
                  const isExcluded = m.failedReasons && m.failedReasons.length > 0;
                  const isBest = !isExcluded && idx === 0;
                  return (
                    <td
                      key={m.matchId}
                      className={`py-3.5 px-4 border-b border-r last:border-r-0 border-slate-200 align-top ${
                        isExcluded
                          ? "bg-rose-50/40 text-rose-800 font-medium"
                          : isBest
                            ? "bg-emerald-50/40 text-slate-800"
                            : "bg-white text-slate-800"
                      }`}
                    >
                      {m.capability.minOrder}
                    </td>
                  );
                })}
              </tr>

              {/* Verifiable Trust Signals */}
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-700 bg-slate-50/60 border-r border-slate-200 align-top">
                  Verifiable Trust Signals
                </td>
                {matches.map((m, idx) => {
                  const isExcluded = m.failedReasons && m.failedReasons.length > 0;
                  const isBest = !isExcluded && idx === 0;
                  return (
                    <td
                      key={m.matchId}
                      className={`py-3.5 px-4 border-r last:border-r-0 border-slate-200 text-slate-600 text-[12px] align-top ${
                        isExcluded
                          ? "bg-rose-50/40"
                          : isBest
                            ? "bg-emerald-50/40"
                            : "bg-white"
                      }`}
                    >
                      {m.company.years_active} yrs active · {m.company.employees} employees ·{" "}
                      {m.company.certifications.length
                        ? m.company.certifications.join(" & ")
                        : "Unverified certs"}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Sticky Bottom Selection Strip */}
        <div className="px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
          <div className="text-[12.5px] text-slate-700 flex items-center gap-2">
            {topQualified ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>
                  Selected for Connection:{" "}
                  <strong>
                    {topQualified.company.name} ({topQualified.matchScore}% Fit)
                  </strong>
                </span>
              </>
            ) : (
              <>
                <Ban className="w-4 h-4 text-rose-500" />
                <span>Only excluded vendors in comparison.</span>
              </>
            )}
          </div>
          {topQualified && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onConnect(topQualified);
              }}
              className="inline-flex items-center gap-2 h-9 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white text-[12.5px] font-semibold shadow-sm"
            >
              <Send className="w-3.5 h-3.5" />
              Draft Connection Request & Generate AI Intro
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
