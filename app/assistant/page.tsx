"use client";

import React, { useState } from "react";
import { Bot, Send, Trash2, ShieldAlert, Loader2, PhoneCall } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { useAppContext } from "@/components/providers/AppProviders";
import type { PreferredLanguage } from "@/types/database";

interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  urgent?: boolean;
}

const greetings: Record<PreferredLanguage, string> = {
  rw: "Muraho! Ndi Umufasha wa AI wa EmergencyCare Connect. Nshobora kugusobanurira ibimenyetso by'ubutabazi bwihutirwa, ubutabazi bw'ibanze bwizewe, n'uko wakoresha uru rubuga. Ndi umufasha wa AI—sindi muganga—sinshobora gusuzuma indwara cyangwa kwandika imiti. Niba hari umuntu uri mu kaga gakomeye, hamagara 112 / 912 ako kanya.",
  en: "Hello, I am the EmergencyCare Connect AI Assistant. I can explain common emergency warning signs, provide safe general first-aid education, and guide you on using this platform. I am an AI assistant—not a doctor—and cannot diagnose conditions or prescribe medication. If someone is in immediate life-threatening danger, call 112 / 912 immediately.",
  fr: "Bonjour, je suis l'assistant IA d'EmergencyCare Connect. Je peux expliquer les signes d'alerte courants, donner des conseils généraux de premiers secours et vous guider sur la plateforme. Je suis une IA—pas un médecin—et je ne pose pas de diagnostic. En cas d'urgence vitale, appelez immédiatement le 112 / 912.",
};

const quickPromptsByLang: Record<PreferredLanguage, string[]> = {
  rw: [
    "Ni ibihe bimenyetso byerekana ko umuntu afite ikibazo gikomeye cyo guhumeka?",
    "Ubutabazi bw'ibanze ku muntu uri kuva amaraso menshi mu gihe utegereje muganga",
    "Ni ryari umuriro w'umwana ugomba gusuzumwa byihutirwa kwa muganga?",
  ],
  en: [
    "What are warning signs of severe breathing difficulty?",
    "Safe first-aid steps for heavy bleeding while waiting for care",
    "When should a fever in a child be evaluated urgently?",
  ],
  fr: [
    "Quels sont les signes d'alerte d'une détresse respiratoire ?",
    "Premiers secours sûrs en cas de saignement abondant",
    "Quand la fièvre d'un enfant nécessite-t-elle une consultation urgente ?",
  ],
};

export default function AssistantPage() {
  const { language, t } = useAppContext();
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "init", sender: "assistant", text: greetings[language] },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async (promptText?: string) => {
    const text = (promptText ?? input).trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    if (!promptText) setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          language,
          history: messages.slice(-6).map((m) => ({ sender: m.sender, text: m.text })),
        }),
      });
      const json = await res.json();

      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          { id: `err-${Date.now()}`, sender: "assistant", text: json.error ?? "Error contacting AI assistant." },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: "assistant",
          text: json.reply,
          urgent: Boolean(json.urgent),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: "assistant",
          text:
            language === "rw"
              ? "Habaye ikibazo cya murandasi. Niba ari ikibazo cyihutirwa, hamagara 112 / 912 ako kanya."
              : "Network error. If this is an emergency, call 112 / 912 immediately.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell
      title={t.nav.assistant}
      subtitle="Kinyarwanda, English, Français — Ubutabazi bw'ibanze n'inama z'umutekano."
    >
      <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-11rem)] card-surface overflow-hidden">
        <div className="bg-amber-50 dark:bg-amber-950/40 border-b border-amber-200 dark:border-amber-800 px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-amber-900 dark:text-amber-200">
            <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0" />
            <span>
              {language === "rw"
                ? "Umufasha wa AI gusa — ntabwo asimbura muganga kandi ntabwo yohereza imbangukiragutabara. Hamagara 112 / 912 mu byihutirwa."
                : "AI Assistant only — does not diagnose, prescribe, or dispatch ambulances. Call 112 / 912 for life-threatening emergencies."}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMessages([{ id: "init", sender: "assistant", text: greetings[language] }])}
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-ink-muted hover:text-emergency transition-colors shrink-0"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>{language === "rw" ? "Siba" : "Clear"}</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  msg.sender === "user"
                    ? "bg-navy-900 text-white dark:bg-medical"
                    : msg.urgent
                    ? "bg-emergency/10 text-ink dark:text-slate-100 border border-emergency/40"
                    : "bg-surface-light dark:bg-navy-900 text-ink dark:text-slate-100 border border-slate-200 dark:border-navy-700"
                }`}
              >
                {msg.sender === "assistant" && (
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-medical">
                      <Bot className="h-3.5 w-3.5" />
                      <span>EmergencyCare AI</span>
                    </div>
                    {msg.urgent && (
                      <a
                        href="tel:112"
                        className="inline-flex items-center gap-1 rounded-lg bg-emergency px-2.5 py-1 text-[11px] font-bold text-white"
                      >
                        <PhoneCall className="h-3 w-3" />
                        <span>112 / 912</span>
                      </a>
                    )}
                  </div>
                )}
                <p>{msg.text}</p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-xs text-ink-muted dark:text-slate-400">
              <Loader2 className="h-4 w-4 animate-spin text-medical" />
              <span>{language === "rw" ? "Gutegura igisubizo..." : "Preparing safe guidance..."}</span>
            </div>
          )}
        </div>

        <div className="px-4 py-2 border-t border-slate-200 dark:border-navy-700 flex flex-wrap gap-2">
          {quickPromptsByLang[language].map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => handleSend(q)}
              className="rounded-full bg-surface-light dark:bg-navy-900 border border-slate-200 dark:border-navy-700 px-3 py-1 text-xs text-ink dark:text-slate-300 hover:border-medical transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-4 border-t border-slate-200 dark:border-navy-700 flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              language === "rw"
                ? "Baza ku bimenyetso by'ubutabazi, ubutabazi bw'ibanze, cyangwa imikoreshereze..."
                : "Ask about warning signs, first-aid steps, or using EmergencyCare Connect..."
            }
            className="flex-1 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 px-4 py-2.5 text-sm focus:border-medical focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-medical px-4 py-2.5 text-sm font-semibold text-white hover:bg-medical-hover transition-colors disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline">{language === "rw" ? "Ohereza" : "Send"}</span>
          </button>
        </form>
      </div>
    </AppShell>
  );
}
