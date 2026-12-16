"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  MapPin,
  PhoneCall,
  CheckCircle2,
  ShieldAlert,
  Navigation,
  Loader2,
  HeartPulse,
  Car,
  Baby,
  Wind,
  Stethoscope,
  HelpCircle,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { useAppContext } from "@/components/providers/AppProviders";
import { generateRequestReference, cn } from "@/lib/utils";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import type { EmergencyCategory, PreferredLanguage } from "@/types/database";

const categoryOptions: {
  value: EmergencyCategory;
  icon: React.ComponentType<{ className?: string }>;
  labels: Record<PreferredLanguage, string>;
}[] = [
  {
    value: "general_medical",
    icon: Stethoscope,
    labels: { rw: "Uburwayi Bukomeye", en: "General Medical", fr: "Urgence Médicale" },
  },
  {
    value: "road_accident",
    icon: Car,
    labels: { rw: "Impanuka y'Umuhanda", en: "Road Accident", fr: "Accident de Route" },
  },
  {
    value: "breathing_difficulty",
    icon: Wind,
    labels: { rw: "Guhumeka Bigoranye", en: "Breathing Difficulty", fr: "Détresse Respiratoire" },
  },
  {
    value: "pregnancy_related",
    icon: HeartPulse,
    labels: { rw: "Ikibazo cy'Umutwite", en: "Pregnancy Emergency", fr: "Urgence Grossesse" },
  },
  {
    value: "child_health",
    icon: Baby,
    labels: { rw: "Ubuzima bw'Umwana", en: "Child Health", fr: "Santé Enfant" },
  },
  {
    value: "other",
    icon: HelpCircle,
    labels: { rw: "Ikindi Kibazo", en: "Other Emergency", fr: "Autre Urgence" },
  },
];

export default function EmergencyRequestPage() {
  const { language } = useAppContext();
  const isRw = language === "rw";
  const isFr = language === "fr";

  const [category, setCategory] = useState<EmergencyCategory>("general_medical");
  const [patientName, setPatientName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [description, setDescription] = useState("");
  const [notifyContacts, setNotifyContacts] = useState(false);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locError, setLocError] = useState<string | null>(null);
  const [locLoading, setLocLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const requestLocation = () => {
    setLocError(null);
    if (!navigator.geolocation) {
      setLocError(
        isRw
          ? "Browser yawe ntiyemera GPS. Ushobora gukomeza kohereza ubusabe."
          : "Geolocation is not supported. You can still submit your request."
      );
      return;
    }
    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
        });
        setLocLoading(false);
      },
      () => {
        setLocError(
          isRw
            ? "Ntitwabashije kubona aho uherereye. Ushobora gukomeza nta GPS."
            : "Location permission denied. You may continue without GPS coordinates."
        );
        setLocLoading(false);
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (patientName.trim().length < 2 || description.trim().length < 10) {
      setSubmitError(
        isRw
          ? "Andika izina ry'umurwayi n'ibisobanuro byibuze inyuguti 10."
          : "Please enter the patient name and at least 10 characters describing the situation."
      );
      return;
    }

    if (!isSupabaseConfigured()) {
      setSubmittedRef(generateRequestReference());
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/emergency", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          emergency_category: category,
          patient_name: patientName.trim(),
          contact_phone: contactPhone.trim() || null,
          description: description.trim(),
          latitude: coords?.lat ?? null,
          longitude: coords?.lng ?? null,
          notify_trusted_contacts: notifyContacts,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setSubmitError(json.error ?? "Failed to submit request.");
        return;
      }
      setSubmittedRef(json.request.reference_number);
    } catch {
      setSubmitError(isRw ? "Habaye ikibazo cya murandasi." : "Network error while submitting request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppShell
      title={isRw ? "Saba Ubutabazi Bwihuse" : isFr ? "Demande d'Urgence" : "Emergency Request"}
      subtitle={
        isRw
          ? "Intambwe 3 zoroshye zo kumenyesha ivuriro riri hafi."
          : "Simple 3-step emergency information sharing."
      }
    >
      <div className="max-w-3xl mx-auto space-y-5">
        <div className="rounded-2xl bg-emergency/10 border border-emergency/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <PhoneCall className="h-5 w-5 text-emergency shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-ink dark:text-slate-200">
              <p className="font-bold text-emergency">
                {isRw ? "Ubuzima buri mu kaga gakomeye?" : "Life-threatening emergency?"}
              </p>
              <p>
                {isRw
                  ? "Kohereza ubusabe hano si ukuvuga ko imbangukiragutabara yahagurutse. Hamagara ako kanya:"
                  : "App submission does not dispatch an ambulance automatically. Call immediately:"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="tel:112"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emergency px-4 py-2.5 text-sm font-bold text-white hover:bg-emergency-hover transition-colors"
            >
              <PhoneCall className="h-4 w-4" />
              <span>112</span>
            </a>
            <a
              href="tel:912"
              className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 dark:bg-navy-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-navy-800 transition-colors"
            >
              <PhoneCall className="h-4 w-4 text-medical" />
              <span>912 (SAMU)</span>
            </a>
          </div>
        </div>

        {submittedRef ? (
          <div className="card-surface p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3 text-medical">
              <CheckCircle2 className="h-7 w-7" />
              <div>
                <h2 className="text-xl font-bold text-navy-900 dark:text-white">
                  {isRw ? "Ubusabe Bwakiriwe" : "Emergency Request Submitted"}
                </h2>
                <p className="text-xs text-ink-muted dark:text-slate-400">
                  {isRw
                    ? "Bika iyi nimero kugira ngo ukurikirane aho ubusabe bugeze."
                    : "Keep this reference number to track facility updates."}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-surface-light dark:bg-navy-900 p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs text-ink-muted dark:text-slate-400">
                  {isRw ? "Nimero y'Ubusabe" : "Reference"}
                </p>
                <p className="font-mono text-lg font-bold text-navy-900 dark:text-white">{submittedRef}</p>
              </div>
              <StatusBadge status="submitted" />
            </div>

            <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-4 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
              <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
              <span>
                {isRw
                  ? "Ubusabe buri kuri Submitted. Nta mbangukiragutabara yoherejwe kugeza igihe ivuriro ryemeje ko ryakiriye ubusabe."
                  : "Status is Submitted. Only an authorized facility can confirm receipt or acceptance."}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setSubmittedRef(null);
                setDescription("");
              }}
              className="rounded-xl bg-navy-900 dark:bg-medical px-5 py-3 text-sm font-semibold text-white"
            >
              {isRw ? "Ohereza Ubundi Busabe" : "Submit Another Request"}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card-surface p-5 sm:p-8 space-y-6">
            {submitError && (
              <div className="rounded-xl bg-emergency-light dark:bg-red-950/40 border border-emergency/30 p-3 text-xs text-emergency">
                {submitError}
              </div>
            )}

            <div className="space-y-2.5">
              <label className="block text-sm font-bold text-navy-900 dark:text-white">
                {isRw ? "1. Hitamo Ubwoko bw'Ikibazo" : "1. Select Emergency Type"}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {categoryOptions.map((cat) => {
                  const Icon = cat.icon;
                  const selected = category === cat.value;
                  return (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => setCategory(cat.value)}
                      className={cn(
                        "flex flex-col items-center justify-center gap-2 rounded-xl border p-3.5 text-center transition-all min-h-[84px]",
                        selected
                          ? "border-emergency bg-emergency/10 text-emergency font-bold ring-2 ring-emergency/25"
                          : "border-slate-200 dark:border-navy-700 hover:border-slate-300 text-ink dark:text-slate-200"
                      )}
                    >
                      <Icon className={cn("h-5 w-5", selected ? "text-emergency" : "text-medical")} />
                      <span className="text-xs leading-tight">{cat.labels[language]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="patientName" className="block text-sm font-bold text-navy-900 dark:text-white">
                  {isRw ? "2. Izina ry'Umurwayi" : "2. Patient Name"}
                </label>
                <input
                  id="patientName"
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder={isRw ? "Amazina yose y'umurwayi" : "Full name of patient"}
                  className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 px-3.5 py-3 text-sm focus:border-emergency focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contactPhone" className="block text-sm font-bold text-navy-900 dark:text-white">
                  {isRw ? "Telefoni yo Kuvugana (Si ngombwa)" : "Contact Phone (Optional)"}
                </label>
                <input
                  id="contactPhone"
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="+250 78X XXX XXX"
                  className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 px-3.5 py-3 text-sm focus:border-emergency focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="description" className="block text-sm font-bold text-navy-900 dark:text-white">
                {isRw ? "3. Sobanura Uko Bimeze" : "3. Describe the Situation"}
              </label>
              <textarea
                id="description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={
                  isRw
                    ? "Urugero: Umurwayi arahumeka nabi, ari kuva amaraso, cyangwa yagize impanuka..."
                    : "Describe symptoms, consciousness, or urgent context..."
                }
                className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 px-3.5 py-3 text-sm focus:border-emergency focus:outline-none"
                required
              />
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-navy-700 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-medical" />
                  <span className="text-sm font-semibold text-navy-900 dark:text-white">
                    {isRw ? "Aho Uherereye (GPS)" : "Share Location (Optional)"}
                  </span>
                </div>
                {coords && (
                  <p className="font-mono text-xs text-medical">
                    GPS: {coords.lat}, {coords.lng}
                  </p>
                )}
                {locError && <p className="text-xs text-amber-600 dark:text-amber-300">{locError}</p>}
              </div>
              <button
                type="button"
                onClick={requestLocation}
                disabled={locLoading}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy-900 dark:bg-navy-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-navy-800 shrink-0"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>
                  {locLoading
                    ? isRw
                      ? "Gushakisha..."
                      : "Detecting..."
                    : isRw
                    ? "Fata Aho Ndi"
                    : "Use My GPS"}
                </span>
              </button>
            </div>

            <label className="flex items-center gap-2.5 text-sm text-ink dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={notifyContacts}
                onChange={(e) => setNotifyContacts(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-medical focus:ring-medical"
              />
              <span>
                {isRw
                  ? "Menyesha abantu bo kwitabaza nabitse muri profile"
                  : "Notify my saved trusted emergency contacts"}
              </span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emergency py-3.5 text-base font-bold text-white shadow-emergency hover:bg-emergency-hover transition-colors disabled:opacity-60"
            >
              {submitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <AlertCircle className="h-5 w-5" />}
              <span>
                {submitting
                  ? isRw
                    ? "Birimo Koherezwa..."
                    : "Submitting..."
                  : isRw
                  ? "Ohereza Ubusabe bw'Ubutabazi"
                  : "Submit Emergency Request"}
              </span>
            </button>
          </form>
        )}
      </div>
    </AppShell>
  );
}
