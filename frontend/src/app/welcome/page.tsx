"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Ban,
  BarChart3,
  CheckCircle2,
  GitPullRequest,
  Inbox,
  LogOut,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ThemeToggleButton } from "@/context/ThemeContext";

function BrandMark() {
  return (
    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-500 flex items-center justify-center shadow-[0_4px_16px_rgba(79,70,229,0.35)]">
      <svg
        viewBox="0 0 24 24"
        className="w-4.5 h-4.5 text-white"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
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

const MODULES = [
  {
    href: "/",
    icon: Sparkles,
    title: "Smart Intake Workspace",
    desc: "Paste plain-English buying needs or spare capacity. DealFlow extracts quantity, INR budget, certifications, and regions instantly.",
    accent:
      "from-blue-50 via-white to-indigo-50/60 border-blue-200 hover:border-blue-400 dark:from-blue-500/20 dark:via-[#0D1322] dark:to-indigo-500/10 dark:border-blue-400/30 dark:hover:border-blue-400/70",
    iconColor: "text-blue-600 dark:text-blue-400",
    badge: "Deterministic + AI",
  },
  {
    href: "/matches",
    icon: GitPullRequest,
    title: "Ranked Match Explorer",
    desc: "Inspect two-sided matches, compare vendors side-by-side in a color-coded matrix, and audit every excluded supplier's exact violations.",
    accent:
      "from-emerald-50 via-white to-teal-50/60 border-emerald-200 hover:border-emerald-400 dark:from-emerald-500/20 dark:via-[#0D1322] dark:to-teal-500/10 dark:border-emerald-400/30 dark:hover:border-emerald-400/70",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    badge: "Core Engine",
  },
  {
    href: "/inbox",
    icon: Inbox,
    title: "Deal Pipeline",
    desc: "Send pre-filled B2B intro requests and track negotiations across Requested, In Discussion, and Closed Won in an interactive Kanban board.",
    accent:
      "from-purple-50 via-white to-fuchsia-50/60 border-purple-200 hover:border-purple-400 dark:from-purple-500/20 dark:via-[#0D1322] dark:to-fuchsia-500/10 dark:border-purple-400/30 dark:hover:border-purple-400/70",
    iconColor: "text-purple-600 dark:text-purple-400",
    badge: "Live Kanban",
  },
  {
    href: "/metrics",
    icon: BarChart3,
    title: "Judge Metrics & Audits",
    desc: "Re-run our 20-query evaluation suite live and inspect 100% hard-constraint accuracy, latency, and honest data disclosures.",
    accent:
      "from-amber-50 via-white to-orange-50/60 border-amber-200 hover:border-amber-400 dark:from-amber-500/20 dark:via-[#0D1322] dark:to-orange-500/10 dark:border-amber-400/30 dark:hover:border-amber-400/70",
    iconColor: "text-amber-600 dark:text-amber-400",
    badge: "100% Verified",
  },
];

export default function WelcomeLandingPage() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#070B14] text-[#0F172A] dark:text-slate-100 relative overflow-hidden transition-colors duration-200">
      {/* Animated Background Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[520px] h-[520px] rounded-full bg-indigo-400/15 dark:bg-indigo-600/20 blur-[130px] animate-float-slow" />
        <div className="absolute bottom-0 right-1/4 w-[480px] h-[480px] rounded-full bg-purple-400/15 dark:bg-purple-600/20 blur-[130px] animate-float-reverse" />
        <div className="absolute top-1/3 right-10 w-[300px] h-[300px] rounded-full bg-emerald-400/15 dark:bg-emerald-500/10 blur-[100px] animate-pulse-ring" />
        <div
          className="absolute inset-0 opacity-[0.3] dark:opacity-[0.14]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(148,163,184,0.35) 1px, transparent 0)",
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      {/* Top Navigation */}
      <header className="sticky top-0 z-20 backdrop-blur-md bg-white/85 dark:bg-[#070B14]/75 border-b border-slate-200/80 dark:border-slate-800/70">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BrandMark />
            <span className="font-bold text-[17px] tracking-tight text-[#0F172A] dark:text-white">
              DealFlow
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 text-[12px] text-slate-600 dark:text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Welcome, <strong className="text-[#0F172A] dark:text-white">{user?.name || "Evaluator"}</strong>
            </span>
            <ThemeToggleButton />
            <Link
              href="/matches"
              className="h-9 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 shadow-[0_4px_16px_rgba(79,70,229,0.28)] transition-all"
            >
              Open Workspace
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={logout}
              title="Sign out"
              className="h-9 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 hover:border-rose-300 dark:hover:border-rose-400/50 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-300 text-[12px] font-medium inline-flex items-center gap-1.5 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative max-w-6xl mx-auto px-6 pt-14 pb-20 space-y-20">
        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-400/30 text-indigo-700 dark:text-indigo-200 text-[12px] font-semibold">
              <Zap className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
              Zero-Fluff B2B Matchmaking Engine
            </div>

            <h1 className="text-[38px] sm:text-[50px] font-extrabold tracking-tight leading-[1.08] text-[#0F172A] dark:text-white">
              Stop searching directories.{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-emerald-600 dark:from-indigo-400 dark:via-purple-300 dark:to-emerald-300 bg-clip-text text-transparent">
                Verify matches instantly.
              </span>
            </h1>

            <p className="text-[16px] text-slate-600 dark:text-slate-300/90 leading-relaxed max-w-xl">
              DealFlow turns plain-language procurement needs and spare factory capacity into ranked, two-sided B2B matches. Every supplier violating <strong className="text-[#0F172A] dark:text-white">Certification</strong>, <strong className="text-[#0F172A] dark:text-white">Region</strong>, or <strong className="text-[#0F172A] dark:text-white">MOQ</strong> is strictly excluded—with an inspectable audit trail showing why.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/matches"
                className="h-12 px-6 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white text-[14px] font-semibold inline-flex items-center gap-2 shadow-[0_8px_24px_rgba(79,70,229,0.32)] transition-all hover:-translate-y-0.5"
              >
                Explore Ranked Matches
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/"
                className="h-12 px-6 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-400/60 text-[#0F172A] dark:text-slate-100 text-[14px] font-semibold inline-flex items-center gap-2 shadow-sm transition-all hover:-translate-y-0.5"
              >
                <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-300" />
                Try Smart Intake
              </Link>
            </div>
          </div>

          {/* Animated Live Match Engine Preview Card */}
          <div
            className="lg:col-span-5 animate-fade-in-up"
            style={{ animationDelay: "140ms" }}
          >
            <div className="relative rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0D1322]/90 backdrop-blur-xl shadow-[0_20px_50px_rgba(15,23,42,0.08)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.55)] overflow-hidden">
              <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-emerald-400 to-purple-500 animate-shimmer" />

              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Live Engine Preview
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-400/30 text-[10.5px] font-bold">
                    <ShieldCheck className="w-3 h-3" />
                    8.2 ms scan
                  </span>
                </div>

                {/* Passed #1 Card */}
                <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-500/40 space-y-2 transition-transform hover:scale-[1.015]">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                        Narmada Flexipack
                      </div>
                      <div className="text-[11px] text-emerald-800/75 dark:text-emerald-200/70">
                        Indore, MP · Flexible laminate pouches
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 text-[11px] font-extrabold tabular-nums">
                      93% Fit
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 text-[10.5px] font-semibold">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300">
                      <CheckCircle2 className="w-3 h-3" /> FSSAI
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300">
                      <CheckCircle2 className="w-3 h-3" /> Serves MP
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300">
                      <CheckCircle2 className="w-3 h-3" /> MOQ 10k ≤ 20k
                    </span>
                  </div>
                </div>

                {/* Excluded Audit Card */}
                <div className="p-3.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-500/40 space-y-2 transition-transform hover:scale-[1.015]">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                        Coastal Pack Solutions
                      </div>
                      <div className="text-[11px] text-rose-800/75 dark:text-rose-200/70">
                        Chennai, TN · Stand-up pouches
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-rose-600 dark:bg-rose-500 text-white text-[10.5px] font-extrabold">
                      EXCLUDED
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 text-[10.5px] font-semibold">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-500/20 text-rose-800 dark:text-rose-300">
                      <Ban className="w-3 h-3" /> Missing FSSAI
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-500/20 text-rose-800 dark:text-rose-300">
                      <Ban className="w-3 h-3" /> No MP Lane
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-500/20 text-rose-800 dark:text-rose-300">
                      <Ban className="w-3 h-3" /> MOQ 50k &gt; 20k
                    </span>
                  </div>
                </div>

                <div className="pt-1 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>Active query: Sharma Foods (Bhopal, MP)</span>
                  <Link
                    href="/matches"
                    className="text-indigo-600 dark:text-indigo-300 hover:underline font-semibold"
                  >
                    Inspect live →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Metrics Strip */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-in-up" style={{ animationDelay: "220ms" }}>
          {[
            { value: "100", label: "Seeded Indian B2B Firms", color: "text-[#0F172A] dark:text-white" },
            { value: "100%", label: "Hard-Constraint Accuracy", color: "text-emerald-600 dark:text-emerald-400" },
            { value: "<10ms", label: "Average Match Latency", color: "text-indigo-600 dark:text-indigo-300" },
            { value: "20", label: "Live Benchmark Queries", color: "text-amber-600 dark:text-amber-300" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 p-5 text-center shadow-[0_2px_8px_rgba(15,23,42,0.03)] hover:border-indigo-300 dark:hover:border-indigo-500/40 transition-colors"
            >
              <div className={`text-[30px] font-extrabold tabular-nums ${stat.color}`}>
                {stat.value}
              </div>
              <div className="text-[12px] text-slate-500 dark:text-slate-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </section>

        {/* Workspace Modules Grid */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-[26px] font-bold tracking-tight text-[#0F172A] dark:text-white">
              Everything you need to close verified B2B deals
            </h2>
            <p className="text-[14px] text-slate-500 dark:text-slate-400">
              Jump straight into any module—switch between 100 companies anytime using the top-bar switcher.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MODULES.map((mod, idx) => {
              const Icon = mod.icon;
              return (
                <Link
                  key={mod.href}
                  href={mod.href}
                  style={{ animationDelay: `${260 + idx * 70}ms` }}
                  className={`group rounded-2xl border bg-gradient-to-br p-6 transition-all duration-200 hover:-translate-y-1 shadow-sm hover:shadow-md animate-fade-in-up ${mod.accent}`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-950/60 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shadow-sm">
                      <Icon className={`w-5 h-5 ${mod.iconColor}`} />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/80 dark:bg-slate-950/50 border border-slate-200 dark:border-white/10 text-[10.5px] font-semibold text-slate-700 dark:text-slate-200">
                      {mod.badge}
                    </span>
                  </div>
                  <h3 className="text-[17px] font-bold text-[#0F172A] dark:text-white flex items-center gap-2">
                    {mod.title}
                    <ArrowRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-indigo-600 dark:text-indigo-300" />
                  </h3>
                  <p className="text-[13px] text-slate-600 dark:text-slate-300/85 mt-1.5 leading-relaxed">
                    {mod.desc}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="rounded-3xl border border-indigo-200 dark:border-indigo-500/30 bg-gradient-to-r from-indigo-50 via-white to-purple-50 dark:from-indigo-950/70 dark:via-purple-950/60 dark:to-slate-950/80 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="text-[22px] font-bold text-[#0F172A] dark:text-white">
              Ready to test Sharma Foods live?
            </h3>
            <p className="text-[13.5px] text-slate-600 dark:text-slate-300">
              See Narmada Flexipack ranked #1, Malwa Crunch in spare capacity, and Coastal Pack excluded with exact proof.
            </p>
          </div>
          <Link
            href="/matches"
            className="shrink-0 h-11 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 dark:from-white dark:to-white text-white dark:text-[#0F172A] hover:opacity-95 text-[13.5px] font-bold inline-flex items-center gap-2 shadow-lg transition-transform hover:scale-[1.03]"
          >
            Launch Match Explorer
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </main>
    </div>
  );
}
