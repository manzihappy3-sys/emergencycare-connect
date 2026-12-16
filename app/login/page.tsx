"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, AlertCircle, ArrowRight, Loader2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Logo } from "@/components/ui/Logo";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError("Please enter both your email address and password.");
      return;
    }

    setLoading(true);
    // Phase 1 UI flow: Supabase Auth integration will be wired in Phase 2
    setTimeout(() => {
      setLoading(false);
      router.push("/dashboard");
    }, 500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-light dark:bg-navy-950">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-md card-surface p-6 sm:p-8 space-y-6">
          <div className="space-y-2 text-center">
            <div className="flex justify-center">
              <Logo showText={false} />
            </div>
            <h1 className="text-2xl font-bold text-navy-900 dark:text-white">Welcome Back</h1>
            <p className="text-sm text-ink-muted dark:text-slate-400">
              Sign in to access your EmergencyCare Connect portal.
            </p>
          </div>

          {error && (
            <div className="rounded-xl bg-emergency-light dark:bg-red-950/40 border border-emergency/30 p-3 flex items-start gap-2.5 text-xs text-emergency">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-sm font-semibold text-navy-900 dark:text-slate-200">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 pl-10 pr-4 py-2.5 text-sm text-ink dark:text-white focus:border-medical focus:outline-none focus:ring-2 focus:ring-medical/20"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-semibold text-navy-900 dark:text-slate-200">
                  Password
                </label>
                <Link href="/forgot-password" className="text-xs font-semibold text-medical hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 pl-10 pr-4 py-2.5 text-sm text-ink dark:text-white focus:border-medical focus:outline-none focus:ring-2 focus:ring-medical/20"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 dark:bg-medical py-2.5 text-sm font-semibold text-white hover:bg-navy-800 dark:hover:bg-medical-hover transition-colors disabled:opacity-60"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              <span>{loading ? "Signing in..." : "Sign In"}</span>
              {!loading && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>

          <p className="text-center text-xs text-ink-muted dark:text-slate-400">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="font-semibold text-medical hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
