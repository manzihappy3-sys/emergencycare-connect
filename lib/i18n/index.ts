import { en, type TranslationDictionary } from "./en";
import { rw } from "./rw";
import { fr } from "./fr";
import type { PreferredLanguage } from "@/types/database";

export type { TranslationDictionary };

export const dictionaries: Record<PreferredLanguage, TranslationDictionary> = {
  en,
  rw,
  fr,
};

export const languageLabels: Record<PreferredLanguage, { code: string; name: string }> = {
  en: { code: "EN", name: "English" },
  rw: { code: "RW", name: "Kinyarwanda" },
  fr: { code: "FR", name: "Français" },
};
