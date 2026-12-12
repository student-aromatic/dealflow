"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ThemeToggleButton } from "@/context/ThemeContext";

function DealFlowBrandMark() {
  return (
    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-500 flex items-center justify-center shadow-[0_4px_18px_rgba(79,70,229,0.35)]">
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 text-white"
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

export default function LoginPage() {
  const router = useRouter();
  const { user, login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      router.replace("/welcome");
    }
  }, [user, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      router.push("/welcome");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Authentication failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function autofillDemo() {
    setEmail("demo@dealflow.in");
    setPassword("DealFlow@2026");
    setError(null);
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#F8FAFC] dark:bg-[#070B14] text-[#0F172A] dark:text-slate-100 flex items-center justify-center p-4 sm:p-6 transition-colors duration-200">
      <div className="fixed top-4 right-4 z-30">
        <ThemeToggleButton />
      </div>

      {/* Animated ambient gradient orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-indigo-400/20 dark:bg-indigo-600/25 blur-[110px] animate-float-slow" />
        <div className="absolute -bottom-32 -right-24 w-[460px] h-[460px] rounded-full bg-purple-400/20 dark:bg-purple-600/25 blur-[120px] animate-float-reverse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-emerald-400/15 dark:bg-emerald-500/10 blur-[110px] animate-pulse-ring" />
        <div
          className="absolute inset-0 opacity-[0.35] dark:opacity-[0.16]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(148,163,184,0.35) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      {/* Main Split Card */}
      <div className="relative w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800/80 bg-white/95 dark:bg-[#0D1322]/75 backdrop-blur-xl shadow-[0_24px_70px_rgba(15,23,42,0.08)] dark:shadow-[0_30px_90px_rgba(0,0,0,0.65)] animate-fade-in-up">
        {/* Left Brand & Security Panel */}
        <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between bg-gradient-to-br from-slate-50 via-indigo-50/40 to-white dark:from-indigo-950/60 dark:via-[#0D1322]/80 dark:to-slate-950/80 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800/80">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <DealFlowBrandMark />
              <div>
                <div className="text-[20px] font-bold tracking-tight text-[#0F172A] dark:text-white leading-none">
                  DealFlow
                </div>
                <div className="text-[11px] font-medium text-indigo-600 dark:text-indigo-300/80 tracking-wide mt-1">
                  Explainable B2B Matchmaking Engine
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-400/30 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                Protected Workspace Access
              </span>
              <h1 className="text-[30px] sm:text-[34px] font-bold tracking-tight leading-[1.15] text-[#0F172A] dark:text-white">
                Match with{" "}
                <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-emerald-600 dark:from-indigo-400 dark:via-purple-300 dark:to-emerald-300 bg-clip-text text-transparent">
                  verified precision
                </span>
                , zero noise.
              </h1>
              <p className="text-[13.5px] text-slate-600 dark:text-slate-400 leading-relaxed max-w-md">
                Sign in to explore hard-constraint B2B matchmaking across 100 synthetic Indian enterprises—with inspectable score breakdowns, two-sided capacity discovery, and live deal pipelines.
              </p>
            </div>

            {/* Security Feature Pills */}
            <div className="space-y-2.5 pt-2">
              {[
                {
                  icon: Lock,
                  title: "Salted scrypt Password Hashing",
                  desc: "Constant-time verification via Node crypto.timingSafeEqual.",
                },
                {
                  icon: KeyRound,
                  title: "HMAC-SHA256 Signed Sessions",
                  desc: "HttpOnly cookies + instant server-side revocation on sign out.",
                },
                {
                  icon: Zap,
                  title: "Rate-Limit Brute Force Shield",
                  desc: "Per-IP attempt throttling protecting workspace credentials.",
                },
              ].map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="flex items-start gap-3 p-3 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
                  >
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200/70 dark:border-indigo-400/25 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-indigo-600 dark:text-indigo-300" />
                    </div>
                    <div>
                      <div className="text-[12.5px] font-semibold text-[#0F172A] dark:text-white">
                        {feat.title}
                      </div>
                      <div className="text-[11.5px] text-slate-500 dark:text-slate-400">
                        {feat.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-6 pt-8 mt-8 border-t border-slate-200 dark:border-slate-800/80 text-[12px]">
            <div>
              <div className="text-[18px] font-bold text-[#0F172A] dark:text-white tabular-nums">100</div>
              <div className="text-slate-500 dark:text-slate-400 text-[11px]">B2B Companies</div>
            </div>
            <div>
              <div className="text-[18px] font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">100%</div>
              <div className="text-slate-500 dark:text-slate-400 text-[11px]">Constraint Accuracy</div>
            </div>
            <div>
              <div className="text-[18px] font-bold text-indigo-600 dark:text-indigo-300 tabular-nums">&lt;10ms</div>
              <div className="text-slate-500 dark:text-slate-400 text-[11px]">Match Latency</div>
            </div>
          </div>
        </div>

        {/* Right Sign-In Form Panel */}
        <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center bg-white dark:bg-transparent">
          <div className="max-w-sm w-full mx-auto space-y-6">
            <div>
              <h2 className="text-[22px] font-bold text-[#0F172A] dark:text-white tracking-tight">
                Sign in to DealFlow
              </h2>
              <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">
                Enter your workspace credentials to continue.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-[12px] font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Work Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-3" />
                  <input
                    id="login-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="demo@dealflow.in"
                    className="w-full h-11 pl-10 pr-4 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 text-[13.5px] text-[#0F172A] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 dark:focus:border-indigo-400 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-[12px] font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-3" />
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full h-11 pl-10 pr-11 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 text-[13.5px] text-[#0F172A] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 dark:focus:border-indigo-400 transition-all"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-3 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div className="px-3.5 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-400/35 text-rose-700 dark:text-rose-200 text-[12.5px] font-medium animate-fade-in-up">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full h-11 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 hover:from-indigo-500 hover:via-violet-500 hover:to-blue-500 disabled:opacity-60 text-white text-[13.5px] font-semibold shadow-[0_6px_24px_rgba(79,70,229,0.32)] inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                {submitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  <>
                    Verify & Enter DealFlow
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Demo Credentials Card */}
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  Demo Credentials
                </span>
                <button
                  type="button"
                  onClick={autofillDemo}
                  className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 hover:underline transition-colors"
                >
                  Autofill →
                </button>
              </div>
              <div className="grid grid-cols-1 gap-1 text-[12px] text-slate-700 dark:text-slate-300 font-mono">
                <div>
                  <span className="text-slate-400 dark:text-slate-500">Email:</span> demo@dealflow.in
                </div>
                <div>
                  <span className="text-slate-400 dark:text-slate-500">Pass:&nbsp;</span> DealFlow@2026
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 pt-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-500" />
                Verified server-side with salted scrypt hash
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
