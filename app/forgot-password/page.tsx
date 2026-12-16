"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, CheckCircle2, ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-light dark:bg-navy-950">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-md card-surface p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold text-navy-900 dark:text-white">Reset Password</h1>
            <p className="text-sm text-ink-muted dark:text-slate-400">
              Enter the email linked to your EmergencyCare Connect account.
            </p>
          </div>

          {sent ? (
            <div className="rounded-xl bg-medical-light dark:bg-emerald-950/40 border border-medical/30 p-4 space-y-2 text-sm">
              <div className="flex items-center gap-2 font-semibold text-medical">
                <CheckCircle2 className="h-4 w-4" />
                <span>Reset Instructions Prepared</span>
              </div>
              <p className="text-xs text-ink dark:text-slate-300">
                If an account exists for <span className="font-semibold">{email}</span>, a password reset link will be
                dispatched once Supabase Auth is configured in Phase 2.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="reset-email" className="block text-sm font-semibold text-navy-900 dark:text-slate-200">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
                  <input
                    id="reset-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 pl-10 pr-4 py-2.5 text-sm focus:border-medical focus:outline-none"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-navy-900 dark:bg-medical py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors"
              >
                Send Reset Link
              </button>
            </form>
          )}

          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-navy-900 dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Sign In</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
