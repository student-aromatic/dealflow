"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Package,
  Pencil,
  ShieldCheck,
  Sparkles,
  Tag,
  Wallet,
  Zap,
} from "lucide-react";
import { useCompany } from "@/context/CompanyContext";
import { parseIntake, updateCompanyProfile } from "@/lib/api";
import type { NeedItem, OfferItem } from "@/types/dealflow";

const DEMO_PRESETS = [
  {
    id: "sharma",
    label: "Load Sharma Foods Demo",
    companyId: "c001",
    text: "We need 20,000 food-grade printed pouches per month delivered to Madhya Pradesh with a budget of INR 2.5-4.0/unit, FSSAI certification mandatory. We also offer 8 tonnes/month spare capacity for contract manufacturing of namkeen and snacks across Madhya Pradesh, Maharashtra, and Chhattisgarh.",
  },
  {
    id: "logistics",
    label: "Load Logistics Buyer Demo",
    companyId: "c005",
    text: "We require fleet tracking software for 75 vehicles with a budget of INR 40,000-90,000/month, ISO 27001 certification required, Pan India deployment. We offer 140 tonnes/week part-truckload freight across Madhya Pradesh, Chhattisgarh, and Maharashtra.",
  },
];

export default function SmartIntakePage() {
  const router = useRouter();
  const {
    activeCompany,
    activeCompanyId,
    setActiveCompanyId,
    refreshCompanies,
    pushToast,
    loading: companyLoading,
  } = useCompany();

  const [intakeText, setIntakeText] = useState(DEMO_PRESETS[0].text);
  const [needs, setNeeds] = useState<NeedItem[]>([]);
  const [offers, setOffers] = useState<OfferItem[]>([]);
  const [confidence, setConfidence] = useState<number>(94);
  const [parserMode, setParserMode] = useState<string>("deterministic");
  const [parsing, setParsing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingPill, setEditingPill] = useState<string | null>(null);

  // Sync preview with the currently viewed company profile when switched
  useEffect(() => {
    if (!activeCompany) return;
    setNeeds(activeCompany.needs || []);
    setOffers(activeCompany.offers || []);

    const needLine = activeCompany.needs?.[0]
      ? `We need ${activeCompany.needs[0].quantity || ""} ${activeCompany.needs[0].title.toLowerCase()} in ${activeCompany.needs[0].delivery_region || activeCompany.state}${activeCompany.needs[0].budget_range ? `, budget ${activeCompany.needs[0].budget_range}` : ""}${activeCompany.needs[0].required_certifications?.length ? `, requiring ${activeCompany.needs[0].required_certifications.join(", ")}` : ""}.`
      : "";
    const offerLine = activeCompany.offers?.[0]
      ? `We offer ${activeCompany.offers[0].quantity || ""} ${activeCompany.offers[0].title.toLowerCase()} across ${(activeCompany.offers[0].regions || [activeCompany.state]).join(", ")}.`
      : "";
    if (needLine || offerLine) {
      setIntakeText([needLine, offerLine].filter(Boolean).join(" "));
    }
    setConfidence(95);
  }, [activeCompany?.id]);

  async function handleExtract(textOverride?: string) {
    const text = textOverride ?? intakeText;
    if (!text.trim()) return;
    setParsing(true);
    try {
      const res = await parseIntake(text);
      setNeeds(res.needs);
      setOffers(res.offers);
      setConfidence(res.confidence);
      setParserMode(res.parser_mode);
      pushToast({
        title: "Structured profile extracted",
        description: `Detected ${res.needs.length} need(s) and ${res.offers.length} offer(s) at ${res.confidence}% confidence.`,
        variant: "success",
      });
    } catch (err) {
      pushToast({
        title: "Extraction failed",
        description: err instanceof Error ? err.message : "Could not reach backend API",
        variant: "error",
      });
    } finally {
      setParsing(false);
    }
  }

  async function handlePreset(preset: (typeof DEMO_PRESETS)[number]) {
    setActiveCompanyId(preset.companyId);
    setIntakeText(preset.text);
    await handleExtract(preset.text);
  }

  async function handleSaveAndViewMatches() {
    if (!activeCompanyId) return;
    setSaving(true);
    try {
      await updateCompanyProfile(activeCompanyId, { offers, needs });
      await refreshCompanies();
      pushToast({
        title: "Profile saved",
        description: `Updated ${activeCompany?.name || "company"} structured constraints. Opening ranked matches.`,
        variant: "success",
      });
      router.push("/matches");
    } catch (err) {
      pushToast({
        title: "Save failed",
        description: err instanceof Error ? err.message : "Could not update company profile",
        variant: "error",
      });
    } finally {
      setSaving(false);
    }
  }

  function updateNeedField(idx: number, field: keyof NeedItem, rawValue: string) {
    setNeeds((prev) =>
      prev.map((item, i) => {
        if (i !== idx) return item;
        if (field === "required_certifications") {
          return {
            ...item,
            required_certifications: rawValue
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean),
          };
        }
        if (field === "delivery_region") {
          return {
            ...item,
            delivery_region: rawValue,
            delivery_regions: rawValue
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean),
          };
        }
        return { ...item, [field]: rawValue };
      })
    );
  }

  function updateOfferField(idx: number, field: keyof OfferItem, rawValue: string) {
    setOffers((prev) =>
      prev.map((item, i) => {
        if (i !== idx) return item;
        if (field === "regions") {
          return {
            ...item,
            regions: rawValue
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean),
          };
        }
        if (field === "certifications") {
          return {
            ...item,
            certifications: rawValue
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean),
          };
        }
        return { ...item, [field]: rawValue };
      })
    );
  }

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex flex-col">
      <div className="max-w-[1380px] w-full mx-auto px-6 py-6 flex-1">
        {/* Compact Workspace Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h1 className="text-[20px] font-semibold tracking-tight text-[#0F172A] dark:text-white">
              Smart Intake Workspace
            </h1>
            <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">
              Describe your procurement needs and spare capacity in plain English. DealFlow extracts hard constraints for zero-noise matching.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[12px]">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-[#059669] dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-500/30 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              Hard-constraint extraction active
            </span>
          </div>
        </div>

        {/* Two-Column Live Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Panel: Free-Text Business Intake */}
          <section className="lg:col-span-6 bg-white dark:bg-[#0D1322] border border-[#E2E8F0] dark:border-slate-800 rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.03)] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E2E8F0] dark:border-slate-800 flex items-center justify-between gap-2 bg-[#F8FAFC]/60 dark:bg-slate-900/60">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#4F46E5] dark:text-indigo-400" />
                <h2 className="text-[13px] font-semibold text-[#0F172A] dark:text-white">
                  Plain-Language Business Intake
                </h2>
              </div>
              <span className="text-[11px] font-medium text-slate-400">
                Live parser
              </span>
            </div>

            <div className="p-5 space-y-4">
              {/* 1-Click Presets */}
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  1-Click Demo Presets
                </div>
                <div className="flex flex-wrap gap-2">
                  {DEMO_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handlePreset(preset)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 text-[#0F172A] dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-500/20 hover:border-indigo-200 dark:hover:border-indigo-500/40 hover:text-[#4F46E5] dark:hover:text-indigo-300 transition-colors"
                    >
                      <Zap className="w-3.5 h-3.5 text-[#D97706]" />
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Main Textarea */}
              <div>
                <label
                  htmlFor="intake-textarea"
                  className="sr-only"
                >
                  Describe what you need and what you offer
                </label>
                <textarea
                  id="intake-textarea"
                  rows={8}
                  value={intakeText}
                  onChange={(e) => setIntakeText(e.target.value)}
                  placeholder="Example: We need 20,000 food-grade printed pouches/month delivered to Madhya Pradesh, budget INR 2.5-4.0/unit, FSSAI required. We offer 8 tonnes/month spare capacity for namkeen contract manufacturing..."
                  className="w-full rounded-xl border border-[#E2E8F0] dark:border-slate-700/80 bg-[#F8FAFC]/50 dark:bg-slate-900/70 p-4 text-[13.5px] leading-relaxed text-[#0F172A] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-indigo-500/20 focus:border-[#4F46E5] resize-none transition-all"
                />
              </div>

              {/* Action Row */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="text-[11px] text-slate-400">
                  Tip: include quantity, INR budget, certification & state for strict filtering.
                </span>
                <button
                  type="button"
                  onClick={() => handleExtract()}
                  disabled={parsing || !intakeText.trim()}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#4F46E5] hover:bg-indigo-700 disabled:opacity-50 text-white text-[13px] font-semibold shadow-sm transition-all shrink-0"
                >
                  <Sparkles className="w-4 h-4" />
                  {parsing ? "Extracting..." : "Extract & Find Matches"}
                </button>
              </div>
            </div>
          </section>

          {/* Right Panel: Real-Time Structured Preview */}
          <section className="lg:col-span-6 bg-white dark:bg-[#0D1322] border border-[#E2E8F0] dark:border-slate-800 rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.03)] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E2E8F0] dark:border-slate-800 flex items-center justify-between gap-2 bg-[#F8FAFC]/60 dark:bg-slate-900/60">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#059669] dark:text-emerald-400" />
                <h2 className="text-[13px] font-semibold text-[#0F172A] dark:text-white">
                  Structured Preview
                </h2>
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                Click any pill to edit inline
              </span>
            </div>

            <div className="p-5 space-y-5">
              {/* Intake Parsing Confidence Bar */}
              <div className="p-3 rounded-lg bg-[#F8FAFC] dark:bg-slate-900/70 border border-[#E2E8F0] dark:border-slate-800">
                <div className="flex items-center justify-between text-[12px] mb-1.5">
                  <span className="font-medium text-slate-600 dark:text-slate-300">
                    Intake Parsing Confidence
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">
                      {parserMode === "gemini+deterministic" ? "Gemini + Rules" : "Deterministic Core"}
                    </span>
                    <span className="font-semibold text-[#059669] dark:text-emerald-400 tabular-nums">
                      {confidence}%
                    </span>
                  </div>
                </div>
                <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#059669] rounded-full transition-all duration-300"
                    style={{ width: `${confidence}%` }}
                  />
                </div>
              </div>

              {/* WHAT YOU NEED */}
              <div>
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#4F46E5]" />
                  <h3 className="text-[12px] font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    What You Need
                  </h3>
                  <span className="text-[11px] text-slate-400 tabular-nums">
                    ({needs.length})
                  </span>
                </div>

                {companyLoading && needs.length === 0 ? (
                  <div className="h-24 rounded-lg bg-slate-50 dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 animate-pulse" />
                ) : needs.length === 0 ? (
                  <div className="p-4 rounded-lg border border-dashed border-[#E2E8F0] dark:border-slate-700 text-[12px] text-slate-400 text-center">
                    No buying needs detected yet. Add a sentence like “We need 20,000 food-grade pouches in MP”.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {needs.map((need, idx) => (
                      <div
                        key={`need-${idx}`}
                        className="p-3.5 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-indigo-200 dark:hover:border-indigo-500/40 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-2 mb-2.5">
                          <div className="font-semibold text-[13.5px] text-[#0F172A] dark:text-white">
                            {need.title}
                          </div>
                          <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide rounded-full bg-indigo-50 dark:bg-indigo-500/20 text-[#4F46E5] dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-500/30 shrink-0">
                            Need
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          <EditablePill
                            id={`need-${idx}-qty`}
                            editingPill={editingPill}
                            setEditingPill={setEditingPill}
                            icon={Package}
                            label="Qty"
                            value={need.quantity || "Unspecified"}
                            onChange={(v) => updateNeedField(idx, "quantity", v)}
                          />
                          <EditablePill
                            id={`need-${idx}-budget`}
                            editingPill={editingPill}
                            setEditingPill={setEditingPill}
                            icon={Wallet}
                            label="Budget"
                            value={need.budget_range || "Open"}
                            onChange={(v) => updateNeedField(idx, "budget_range", v)}
                          />
                          <EditablePill
                            id={`need-${idx}-cert`}
                            editingPill={editingPill}
                            setEditingPill={setEditingPill}
                            icon={ShieldCheck}
                            label="Cert"
                            tone="emerald"
                            value={
                              need.required_certifications?.length
                                ? need.required_certifications.join(", ")
                                : "None"
                            }
                            onChange={(v) =>
                              updateNeedField(idx, "required_certifications", v)
                            }
                          />
                          <EditablePill
                            id={`need-${idx}-region`}
                            editingPill={editingPill}
                            setEditingPill={setEditingPill}
                            icon={MapPin}
                            label="Region"
                            value={need.delivery_region || "Pan India"}
                            onChange={(v) =>
                              updateNeedField(idx, "delivery_region", v)
                            }
                          />
                        </div>
                        {need.category_tags?.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1 mt-2.5 pt-2.5 border-t border-slate-100">
                            <Tag className="w-3 h-3 text-slate-400 mr-0.5" />
                            {need.category_tags.slice(0, 5).map((tag) => (
                              <span
                                key={tag}
                                className="px-1.5 py-0.5 rounded text-[10.5px] bg-slate-100 text-slate-600"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* WHAT YOU OFFER */}
              <div>
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#059669]" />
                  <h3 className="text-[12px] font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    What You Offer (Spare Capacity)
                  </h3>
                  <span className="text-[11px] text-slate-400 tabular-nums">
                    ({offers.length})
                  </span>
                </div>

                {offers.length === 0 ? (
                  <div className="p-4 rounded-lg border border-dashed border-[#E2E8F0] dark:border-slate-700 text-[12px] text-slate-400 text-center">
                    No spare capacity offers detected. Mention what you can manufacture or supply to unlock reverse buyer matches.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {offers.map((offer, idx) => (
                      <div
                        key={`offer-${idx}`}
                        className="p-3.5 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-emerald-200 dark:hover:border-emerald-500/40 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-2 mb-2.5">
                          <div className="font-semibold text-[13.5px] text-[#0F172A] dark:text-white">
                            {offer.title}
                          </div>
                          <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide rounded-full bg-emerald-50 dark:bg-emerald-500/20 text-[#059669] dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-500/30 shrink-0">
                            Offer
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          <EditablePill
                            id={`offer-${idx}-qty`}
                            editingPill={editingPill}
                            setEditingPill={setEditingPill}
                            icon={Package}
                            label="Capacity"
                            value={offer.quantity || "Available"}
                            onChange={(v) => updateOfferField(idx, "quantity", v)}
                          />
                          <EditablePill
                            id={`offer-${idx}-price`}
                            editingPill={editingPill}
                            setEditingPill={setEditingPill}
                            icon={Wallet}
                            label="Price"
                            value={offer.price_range_label || "On request"}
                            onChange={(v) => updateOfferField(idx, "price_range_label", v)}
                          />
                          <EditablePill
                            id={`offer-${idx}-cert`}
                            editingPill={editingPill}
                            setEditingPill={setEditingPill}
                            icon={ShieldCheck}
                            label="Cert"
                            tone="emerald"
                            value={
                              offer.certifications?.length
                                ? offer.certifications.join(", ")
                                : activeCompany?.certifications?.join(", ") || "None"
                            }
                            onChange={(v) => updateOfferField(idx, "certifications", v)}
                          />
                          <EditablePill
                            id={`offer-${idx}-regions`}
                            editingPill={editingPill}
                            setEditingPill={setEditingPill}
                            icon={MapPin}
                            label="Serves"
                            value={(offer.regions || []).join(", ") || "Pan India"}
                            onChange={(v) => updateOfferField(idx, "regions", v)}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Bottom Sticky Action Bar */}
      <div className="sticky bottom-0 z-10 bg-white/95 dark:bg-[#0D1322]/95 backdrop-blur border-t border-[#E2E8F0] dark:border-slate-800 px-6 py-3.5">
        <div className="max-w-[1380px] mx-auto flex items-center justify-between gap-4">
          <div className="text-[12px] text-slate-500 dark:text-slate-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#059669]" />
            Ready for{" "}
            <span className="font-semibold text-[#0F172A] dark:text-white">
              {activeCompany?.name || "active company"}
            </span>
            : {needs.length} need(s) · {offers.length} spare capacity offer(s)
          </div>
          <button
            type="button"
            onClick={handleSaveAndViewMatches}
            disabled={saving}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[#4F46E5] hover:bg-indigo-700 disabled:opacity-60 text-white text-[13px] font-semibold shadow-sm transition-all"
          >
            {saving ? "Saving..." : "Save Profile & View Ranked Matches"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function EditablePill({
  id,
  editingPill,
  setEditingPill,
  icon: Icon,
  label,
  value,
  onChange,
  tone = "slate",
}: {
  id: string;
  editingPill: string | null;
  setEditingPill: (id: string | null) => void;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  onChange: (value: string) => void;
  tone?: "slate" | "emerald";
}) {
  const isEditing = editingPill === id;

  if (isEditing) {
    return (
      <input
        autoFocus
        defaultValue={value}
        onBlur={(e) => {
          onChange(e.target.value);
          setEditingPill(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onChange((e.target as HTMLInputElement).value);
            setEditingPill(null);
          }
          if (e.key === "Escape") {
            setEditingPill(null);
          }
        }}
        className="h-7 px-2.5 text-[11.5px] font-medium rounded-md border border-[#4F46E5] bg-white ring-2 ring-indigo-500/20 focus:outline-none min-w-[120px]"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setEditingPill(id)}
      title={`Click to edit ${label}`}
      className={`group inline-flex items-center gap-1.5 h-7 px-2.5 rounded-md border text-[11.5px] transition-colors ${
        tone === "emerald"
          ? "bg-emerald-50/70 dark:bg-emerald-500/15 border-emerald-200/80 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100/70"
          : "bg-[#F8FAFC] dark:bg-slate-800/80 border-[#E2E8F0] dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40"
      }`}
    >
      <Icon className="w-3 h-3 opacity-70" />
      <span className="text-slate-400 font-normal">{label}:</span>
      <span className="font-semibold">{value}</span>
      <Pencil className="w-2.5 h-2.5 opacity-0 group-hover:opacity-60 transition-opacity" />
    </button>
  );
}
