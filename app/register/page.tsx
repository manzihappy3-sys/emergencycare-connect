"use client";

import React, { useState } from "react";
import Link from "next/link";
import { User, Mail, Phone, Lock, Globe, ShieldAlert, CheckCircle2, Loader2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import type { PreferredLanguage } from "@/types/database";

type RegisterAccountType = "patient" | "caregiver" | "healthcare_professional" | "facility_admin";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState<PreferredLanguage>("en");
  const [accountType, setAccountType] = useState<RegisterAccountType>("patient");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const needsApproval = accountType === "healthcare_professional" || accountType === "facility_admin";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    setLoading(true);
    // Phase 1 UI flow: Supabase Auth signUp + profile trigger will be wired in Phase 2
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-light dark:bg-navy-950">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-lg card-surface p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold text-navy-900 dark:text-white">Create Your Account</h1>
            <p className="text-sm text-ink-muted dark:text-slate-400">
              Join EmergencyCare Connect to coordinate emergency health information safely.
            </p>
          </div>

          {submitted ? (
            <div className="rounded-2xl bg-medical-light dark:bg-emerald-950/40 border border-medical/30 p-5 space-y-3">
              <div className="flex items-center gap-2 text-medical font-bold">
                <CheckCircle2 className="h-5 w-5" />
                <span>Registration Prepared (Phase 1 Preview)</span>
              </div>
              <p className="text-sm text-ink dark:text-slate-200">
                {needsApproval
                  ? "Your account is registered with standard patient access while your Healthcare/Facility role request awaits verification by an authorized administrator."
                  : "Your account details are ready. Connect Supabase in Phase 2 to persist live authentication."}
              </p>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center rounded-xl bg-navy-900 dark:bg-medical px-4 py-2 text-sm font-semibold text-white"
              >
                Continue to Dashboard
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-xl bg-emergency-light dark:bg-red-950/40 border border-emergency/30 p-3 text-xs text-emergency">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="fullName" className="block text-sm font-semibold text-navy-900 dark:text-slate-200">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
                    <input
                      id="fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Jean Paul Habimana"
                      className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 pl-10 pr-4 py-2.5 text-sm focus:border-medical focus:outline-none"
                      required
                    />
                  </div>
                </div>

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
                      className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 pl-10 pr-4 py-2.5 text-sm focus:border-medical focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="phone" className="block text-sm font-semibold text-navy-900 dark:text-slate-200">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+250 78X XXX XXX"
                      className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 pl-10 pr-4 py-2.5 text-sm focus:border-medical focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="language" className="block text-sm font-semibold text-navy-900 dark:text-slate-200">
                    Preferred Language
                  </label>
                  <div className="relative">
                    <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
                    <select
                      id="language"
                      value={preferredLanguage}
                      onChange={(e) => setPreferredLanguage(e.target.value as PreferredLanguage)}
                      className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 pl-10 pr-4 py-2.5 text-sm focus:border-medical focus:outline-none"
                    >
                      <option value="en">English</option>
                      <option value="rw">Kinyarwanda</option>
                      <option value="fr">Français</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="accountType" className="block text-sm font-semibold text-navy-900 dark:text-slate-200">
                    Account Type
                  </label>
                  <select
                    id="accountType"
                    value={accountType}
                    onChange={(e) => setAccountType(e.target.value as RegisterAccountType)}
                    className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 px-3.5 py-2.5 text-sm focus:border-medical focus:outline-none"
                  >
                    <option value="patient">Patient</option>
                    <option value="caregiver">Caregiver</option>
                    <option value="healthcare_professional">Healthcare Professional</option>
                    <option value="facility_admin">Facility Administrator</option>
                  </select>
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="password" className="block text-sm font-semibold text-navy-900 dark:text-slate-200">
                    Password (min. 8 characters)
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
                    <input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create a strong password"
                      className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 pl-10 pr-4 py-2.5 text-sm focus:border-medical focus:outline-none"
                      required
                    />
                  </div>
                </div>
              </div>

              {needsApproval && (
                <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-3.5 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
                  <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                  <span>
                    Privileged healthcare and facility administrator roles cannot be self-granted. Your account will
                    be created with standard access until approved by an authorized system administrator.
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-medical py-2.5 text-sm font-semibold text-white hover:bg-medical-hover transition-colors disabled:opacity-60"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>{loading ? "Creating account..." : "Create Account"}</span>
              </button>
            </form>
          )}

          <p className="text-center text-xs text-ink-muted dark:text-slate-400">
            Already registered?{" "}
            <Link href="/login" className="font-semibold text-medical hover:underline">
              Sign in here
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
