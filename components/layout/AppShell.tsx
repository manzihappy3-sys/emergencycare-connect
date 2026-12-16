"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  AlertCircle,
  Bot,
  Hospital,
  UserCheck,
  Stethoscope,
  ShieldCheck,
  LogOut,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { useAppContext } from "@/components/providers/AppProviders";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

export function AppShell({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useAppContext();

  const handleSignOut = async () => {
    if (isSupabaseConfigured()) {
      const supabase = createClient();
      await supabase.auth.signOut();
    }
    router.push("/login");
    router.refresh();
  };

  const navItems = [
    { href: "/dashboard", label: t.nav.dashboard, icon: LayoutDashboard },
    { href: "/emergency", label: t.nav.emergency, icon: AlertCircle, urgent: true },
    { href: "/assistant", label: t.nav.assistant, icon: Bot },
    { href: "/hospitals", label: t.nav.hospitals, icon: Hospital },
    { href: "/profile", label: t.nav.profile, icon: UserCheck },
    { href: "/healthcare", label: t.nav.healthcare, icon: Stethoscope },
    { href: "/admin", label: t.nav.admin, icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-surface-light dark:bg-navy-950 text-ink dark:text-slate-100">
      <Navbar />

      <div className="border-b border-slate-200 dark:border-navy-800 bg-white dark:bg-navy-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 py-2.5 overflow-x-auto">
            <nav className="flex items-center gap-1.5 shrink-0">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors",
                      item.urgent && !active
                        ? "bg-emergency/10 text-emergency hover:bg-emergency hover:text-white font-semibold"
                        : active
                        ? "bg-navy-900 text-white dark:bg-medical font-semibold"
                        : "text-ink-muted dark:text-slate-300 hover:bg-surface-light dark:hover:bg-navy-800 hover:text-navy-900 dark:hover:text-white"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-ink-muted hover:text-emergency whitespace-nowrap transition-colors shrink-0"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{t.nav.logout}</span>
            </button>
          </div>
        </div>
      </div>

      {(title || subtitle) && (
        <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pt-6 pb-2">
          {title && <h1 className="text-xl sm:text-2xl font-bold text-navy-900 dark:text-white">{title}</h1>}
          {subtitle && <p className="text-xs sm:text-sm text-ink-muted dark:text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
      )}

      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {children}
      </main>
    </div>
  );
}
