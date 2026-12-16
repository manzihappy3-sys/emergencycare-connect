"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { dictionaries, type TranslationDictionary } from "@/lib/i18n";
import type { PreferredLanguage } from "@/types/database";

type Theme = "light" | "dark";

interface AppContextValue {
  theme: Theme;
  toggleTheme: () => void;
  language: PreferredLanguage;
  setLanguage: (lang: PreferredLanguage) => void;
  t: TranslationDictionary;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [language, setLanguageState] = useState<PreferredLanguage>("rw");

  useEffect(() => {
    const savedTheme = localStorage.getItem("ecc_theme") as Theme | null;
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }
    const savedLang = localStorage.getItem("ecc_lang") as PreferredLanguage | null;
    if (savedLang && (savedLang === "en" || savedLang === "rw" || savedLang === "fr")) {
      setLanguageState(savedLang);
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: Theme = prev === "light" ? "dark" : "light";
      localStorage.setItem("ecc_theme", next);
      document.documentElement.classList.toggle("dark", next === "dark");
      return next;
    });
  };

  const setLanguage = (lang: PreferredLanguage) => {
    setLanguageState(lang);
    localStorage.setItem("ecc_lang", lang);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        language,
        setLanguage,
        t: dictionaries[language],
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppContext must be used within AppProviders");
  }
  return ctx;
}
