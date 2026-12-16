"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon, Globe, AlertCircle, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { useAppContext } from "@/components/providers/AppProviders";
import { languageLabels } from "@/lib/i18n";
import type { PreferredLanguage } from "@/types/database";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, language, setLanguage, t } = useAppContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/hospitals", label: t.nav.hospitals },
    { href: "/assistant", label: t.nav.assistant },
    { href: "/dashboard", label: t.nav.dashboard },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 dark:border-navy-700/80 bg-white/95 dark:bg-navy-900/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="focus:outline-none">
          <Logo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                  active
                    ? "bg-surface-light dark:bg-navy-800 text-navy-900 dark:text-white font-semibold"
                    : "text-ink-muted dark:text-slate-300 hover:text-navy-900 dark:hover:text-white hover:bg-surface-light/70 dark:hover:bg-navy-800/60"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          {/* Language Selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-navy-700 px-2.5 py-1.5 text-xs font-semibold text-ink dark:text-slate-200 hover:bg-surface-light dark:hover:bg-navy-800 transition-colors"
              aria-label="Select Language"
            >
              <Globe className="h-3.5 w-3.5 text-medical" />
              <span>{languageLabels[language].code}</span>
              <ChevronDown className="h-3 w-3 opacity-60" />
            </button>
            {langOpen && (
              <div
                className="absolute right-0 mt-1.5 w-36 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 shadow-card p-1 z-50"
                onMouseLeave={() => setLangOpen(false)}
              >
                {(Object.keys(languageLabels) as PreferredLanguage[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      setLanguage(code);
                      setLangOpen(false);
                    }}
                    className={cn(
                      "w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between",
                      language === code
                        ? "bg-navy-900 text-white dark:bg-medical"
                        : "text-ink dark:text-slate-200 hover:bg-surface-light dark:hover:bg-navy-700"
                    )}
                  >
                    <span>{languageLabels[code].name}</span>
                    <span className="opacity-70">{languageLabels[code].code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-navy-700 text-ink dark:text-slate-200 hover:bg-surface-light dark:hover:bg-navy-800 transition-colors"
            aria-label="Toggle color theme"
          >
            {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <Link
            href="/login"
            className="px-3 py-1.5 text-sm font-semibold text-ink dark:text-slate-200 hover:text-navy-900 dark:hover:text-white transition-colors"
          >
            {t.nav.login}
          </Link>

          <Link
            href="/register"
            className="rounded-lg bg-navy-900 dark:bg-navy-700 px-3.5 py-2 text-sm font-semibold text-white hover:bg-navy-800 dark:hover:bg-navy-600 transition-colors"
          >
            {t.nav.register}
          </Link>

          <Link
            href="/emergency"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emergency px-3.5 py-2 text-sm font-semibold text-white shadow-emergency hover:bg-emergency-hover transition-colors"
          >
            <AlertCircle className="h-4 w-4" />
            <span>{t.nav.emergency}</span>
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <Link
            href="/emergency"
            className="inline-flex items-center gap-1 rounded-lg bg-emergency px-2.5 py-1.5 text-xs font-semibold text-white"
          >
            <AlertCircle className="h-3.5 w-3.5" />
            <span>SOS</span>
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-navy-700 text-ink dark:text-slate-200"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-navy-700 text-ink dark:text-slate-200"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "block px-3 py-2.5 rounded-lg text-sm font-medium",
                    pathname === link.href
                      ? "bg-surface-light dark:bg-navy-800 text-navy-900 dark:text-white font-semibold"
                      : "text-ink-muted dark:text-slate-300"
                  )}
                >
                  {link.label}
                </Link>
              ))}

              <div className="pt-2 border-t border-slate-200 dark:border-navy-700 flex items-center gap-2">
                {(Object.keys(languageLabels) as PreferredLanguage[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLanguage(code)}
                    className={cn(
                      "px-2.5 py-1 rounded-md text-xs font-semibold border",
                      language === code
                        ? "bg-navy-900 text-white border-navy-900 dark:bg-medical dark:border-medical"
                        : "border-slate-200 dark:border-navy-700 text-ink dark:text-slate-300"
                    )}
                  >
                    {languageLabels[code].name}
                  </button>
                ))}
              </div>

              <div className="pt-2 grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="text-center rounded-lg border border-slate-200 dark:border-navy-700 py-2 text-sm font-semibold text-ink dark:text-white"
                >
                  {t.nav.login}
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="text-center rounded-lg bg-navy-900 dark:bg-medical py-2 text-sm font-semibold text-white"
                >
                  {t.nav.register}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
