"use client";

import React from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { useAppContext } from "@/components/providers/AppProviders";
import { PhoneCall, ShieldAlert } from "lucide-react";

export function Footer() {
  const { t } = useAppContext();

  return (
    <footer className="bg-navy-900 text-slate-300 border-t border-navy-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-4">
            <Logo darkText={false} />
            <p className="text-sm text-slate-300 max-w-md leading-relaxed">
              {t.brand.slogan}
            </p>
            <div className="rounded-xl bg-navy-800/80 border border-navy-700 p-3.5 flex items-start gap-3 max-w-lg">
              <ShieldAlert className="h-5 w-5 text-emergency shrink-0 mt-0.5" />
              <p className="text-xs text-slate-300 leading-relaxed">{t.brand.disclaimer}</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/emergency" className="hover:text-white transition-colors">
                  {t.nav.emergency}
                </Link>
              </li>
              <li>
                <Link href="/hospitals" className="hover:text-white transition-colors">
                  {t.nav.hospitals}
                </Link>
              </li>
              <li>
                <Link href="/assistant" className="hover:text-white transition-colors">
                  {t.nav.assistant}
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white transition-colors">
                  {t.nav.dashboard}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
              {t.footer.portals}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  {t.nav.login}
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white transition-colors">
                  {t.nav.register}
                </Link>
              </li>
              <li>
                <Link href="/healthcare" className="hover:text-white transition-colors">
                  {t.nav.healthcare}
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors">
                  {t.nav.admin}
                </Link>
              </li>
            </ul>
            <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emergency/15 border border-emergency/30 px-3 py-2 text-xs text-red-200">
              <PhoneCall className="h-3.5 w-3.5 text-emergency" />
              <span>Rwanda Emergency: 112 / 912</span>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} {t.footer.rights}</p>
          <p>Next.js &bull; TypeScript &bull; Supabase &bull; OpenStreetMap</p>
        </div>
      </div>
    </footer>
  );
}
