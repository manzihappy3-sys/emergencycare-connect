"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Bot,
  Hospital,
  ShieldCheck,
  MapPin,
  FileHeart,
  Stethoscope,
  PhoneCall,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useAppContext } from "@/components/providers/AppProviders";
import { DEMO_FACILITIES } from "@/lib/demo-data";

const featureIcons = [AlertCircle, Bot, MapPin, FileHeart, Stethoscope, Lock];

export default function LandingPage() {
  const { t } = useAppContext();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-navy-900 text-white py-16 sm:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(22,163,106,0.16),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(229,57,69,0.16),transparent_45%)]"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-7 space-y-6"
              >
                <div className="inline-flex items-center gap-2 rounded-full bg-navy-800 border border-navy-700 px-3.5 py-1.5 text-xs font-semibold text-medical">
                  <span className="h-2 w-2 rounded-full bg-medical animate-pulse" />
                  <span>{t.hero.badge}</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15]">
                  {t.hero.title}
                </h1>

                <p className="text-base sm:text-lg font-semibold text-emergency">
                  {t.brand.slogan}
                </p>

                <div className="space-y-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  <p>{t.hero.problem}</p>
                  <p className="text-white/95 font-medium">{t.hero.solution}</p>
                </div>

                {/* Primary CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/register"
                    className="inline-flex items-center gap-2 rounded-xl bg-medical px-5 py-3 text-sm font-semibold text-white hover:bg-medical-hover transition-colors"
                  >
                    <span>{t.hero.ctaPrimary}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="/hospitals"
                    className="inline-flex items-center gap-2 rounded-xl bg-navy-800 border border-navy-600 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-700 transition-colors"
                  >
                    <Hospital className="h-4 w-4 text-medical" />
                    <span>{t.hero.ctaHospitals}</span>
                  </Link>

                  <Link
                    href="/assistant"
                    className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                  >
                    <Bot className="h-4 w-4 text-sky-300" />
                    <span>{t.hero.ctaAssistant}</span>
                  </Link>
                </div>

                {/* Urgent Action & Official Disclaimer */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                  <Link
                    href="/emergency"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emergency px-5 py-3 text-sm font-bold text-white shadow-emergency hover:bg-emergency-hover transition-colors"
                  >
                    <AlertCircle className="h-4 w-4" />
                    <span>{t.hero.ctaEmergency}</span>
                  </Link>
                  <div className="flex items-center gap-2 text-xs text-red-200 bg-emergency/15 border border-emergency/30 rounded-xl px-3.5 py-2.5">
                    <PhoneCall className="h-4 w-4 text-emergency shrink-0" />
                    <span>{t.hero.officialCallout}</span>
                  </div>
                </div>
              </motion.div>

              {/* Right Hero Coordination Preview Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="lg:col-span-5"
              >
                <div className="rounded-2xl bg-navy-800/90 border border-navy-700 p-6 shadow-2xl space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Coordination Snapshot
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-medical/20 px-2.5 py-1 text-xs font-semibold text-medical">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Role-Protected
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="rounded-xl bg-navy-900/80 border border-navy-700 p-4 flex items-start gap-3">
                      <div className="h-9 w-9 rounded-lg bg-emergency/20 flex items-center justify-center shrink-0">
                        <AlertCircle className="h-5 w-5 text-emergency" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">Structured Request Intake</p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          6 emergency categories, GPS coordinates (with permission), and trackable reference IDs.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-navy-900/80 border border-navy-700 p-4 flex items-start gap-3">
                      <div className="h-9 w-9 rounded-lg bg-medical/20 flex items-center justify-center shrink-0">
                        <Bot className="h-5 w-5 text-medical" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">Multilingual AI Safety Triage</p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          Supports English, Kinyarwanda, and French with strict non-diagnostic safety guardrails.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-navy-900/80 border border-navy-700 p-4 flex items-start gap-3">
                      <div className="h-9 w-9 rounded-lg bg-sky-500/20 flex items-center justify-center shrink-0">
                        <MapPin className="h-5 w-5 text-sky-400" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">Facility Discovery & Status</p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          OpenStreetMap hospital finder with confirmed facility status updates—never simulated dispatch.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="py-16 sm:py-20 bg-white dark:bg-navy-900 border-b border-slate-200 dark:border-navy-800">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
                {t.features.title}
              </h2>
              <p className="mt-3 text-ink-muted dark:text-slate-300">{t.features.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {t.features.items.map((item, idx) => {
                const Icon = featureIcons[idx] || ShieldCheck;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="card-surface p-6 space-y-3"
                  >
                    <div className="h-10 w-10 rounded-xl bg-navy-900/5 dark:bg-navy-700 flex items-center justify-center">
                      <Icon className="h-5 w-5 text-emergency" />
                    </div>
                    <h3 className="text-lg font-bold text-navy-900 dark:text-white">{item.title}</h3>
                    <p className="text-sm text-ink-muted dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 sm:py-20 bg-surface-light dark:bg-navy-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
                {t.howItWorks.title}
              </h2>
              <p className="mt-3 text-ink-muted dark:text-slate-300">{t.howItWorks.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.howItWorks.steps.map((step) => (
                <div key={step.step} className="card-surface p-6 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="font-mono text-xs font-bold text-medical bg-medical-light dark:bg-emerald-900/40 px-2.5 py-1 rounded-md">
                      STEP {step.step}
                    </span>
                    <h3 className="mt-4 text-base font-bold text-navy-900 dark:text-white">{step.title}</h3>
                    <p className="mt-2 text-sm text-ink-muted dark:text-slate-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Healthcare Facilities Preview */}
        <section className="py-16 sm:py-20 bg-white dark:bg-navy-900 border-t border-slate-200 dark:border-navy-800">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <span className="inline-flex items-center rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 px-3 py-1 text-xs font-semibold">
                  {t.facilitiesPreview.badge}
                </span>
                <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
                  {t.facilitiesPreview.title}
                </h2>
                <p className="mt-2 text-sm text-ink-muted dark:text-slate-300">
                  {t.facilitiesPreview.subtitle}
                </p>
              </div>

              <Link
                href="/hospitals"
                className="inline-flex items-center gap-2 rounded-xl bg-navy-900 dark:bg-medical px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors shrink-0"
              >
                <MapPin className="h-4 w-4" />
                <span>{t.facilitiesPreview.viewAll}</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {DEMO_FACILITIES.map((facility) => (
                <div key={facility.id} className="card-surface p-6 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-semibold text-medical bg-medical-light dark:bg-emerald-900/40 px-2.5 py-0.5 rounded-full">
                      {facility.facility_type}
                    </span>
                    <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/30 px-2 py-0.5 rounded">
                      Sample Record
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-navy-900 dark:text-white">
                    {facility.facility_name}
                  </h3>
                  <p className="text-xs text-ink-muted dark:text-slate-300">
                    {facility.address} &bull; {facility.district}, {facility.province}
                  </p>
                  <p className="text-xs font-mono text-ink dark:text-slate-200">{facility.phone}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Project */}
        <section className="py-16 bg-surface-light dark:bg-navy-950 border-t border-slate-200 dark:border-navy-800">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="card-surface p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <h2 className="text-2xl font-bold text-navy-900 dark:text-white">{t.about.title}</h2>
                <p className="text-sm sm:text-base text-ink-muted dark:text-slate-300 leading-relaxed">
                  {t.about.description}
                </p>
                <p className="text-xs font-medium text-medical flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{t.about.note}</span>
                </p>
              </div>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-navy-900 dark:bg-navy-700 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800 transition-colors shrink-0"
              >
                <span>Open App Preview</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
