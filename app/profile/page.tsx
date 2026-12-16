"use client";

import React, { useState } from "react";
import { Lock, Plus, Trash2, Save, CheckCircle2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import type { PreferredLanguage } from "@/types/database";

interface ContactDraft {
  id: string;
  contact_name: string;
  phone: string;
  relationship: string;
}

export default function ProfilePage() {
  const [fullName, setFullName] = useState("Demo User");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("+250 788 000 000");
  const [language, setLanguage] = useState<PreferredLanguage>("en");
  const [allergies, setAllergies] = useState("");
  const [medicalNotes, setMedicalNotes] = useState("");
  const [contacts, setContacts] = useState<ContactDraft[]>([
    { id: "c-1", contact_name: "Trusted Contact (Sample)", phone: "+250 788 000 111", relationship: "Family" },
  ]);
  const [saved, setSaved] = useState(false);

  const addContact = () => {
    setContacts((prev) => [
      ...prev,
      { id: `c-${Date.now()}`, contact_name: "", phone: "", relationship: "" },
    ]);
  };

  const removeContact = (id: string) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppShell
      title="Emergency Profile"
      subtitle="Protected personal details, allergies, and trusted emergency contacts."
    >
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="rounded-2xl bg-navy-900 text-white p-4 flex items-start gap-3 text-xs sm:text-sm">
          <Lock className="h-5 w-5 text-medical shrink-0 mt-0.5" />
          <p>
            <strong>Strict Authorization Protection:</strong> Medical notes and allergies are protected by Supabase
            Row Level Security (RLS) and are only accessible to you and authorized healthcare professionals handling an
            assigned request.
          </p>
        </div>

        <form onSubmit={handleSave} className="card-surface p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-navy-900 dark:text-white">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 px-3.5 py-2.5 text-sm"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-navy-900 dark:text-white">
                Date of Birth (Optional)
              </label>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-navy-900 dark:text-white">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-navy-900 dark:text-white">Preferred Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as PreferredLanguage)}
                className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 px-3.5 py-2.5 text-sm"
              >
                <option value="en">English</option>
                <option value="rw">Kinyarwanda</option>
                <option value="fr">Français</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-navy-900 dark:text-white">
              Known Allergies (Optional)
            </label>
            <input
              type="text"
              value={allergies}
              onChange={(e) => setAllergies(e.target.value)}
              placeholder="e.g., Penicillin, peanuts (leave blank if none)"
              className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-navy-900 dark:text-white">
              Important Medical Information (Optional)
            </label>
            <textarea
              rows={3}
              value={medicalNotes}
              onChange={(e) => setMedicalNotes(e.target.value)}
              placeholder="e.g., Chronic conditions, blood type, current critical medications..."
              className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 px-3.5 py-2.5 text-sm"
            />
          </div>

          {/* Emergency Contacts */}
          <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-navy-700">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-navy-900 dark:text-white">Emergency Contacts</h3>
              <button
                type="button"
                onClick={addContact}
                className="inline-flex items-center gap-1 rounded-lg bg-surface-light dark:bg-navy-700 px-3 py-1.5 text-xs font-semibold text-navy-900 dark:text-white"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Contact</span>
              </button>
            </div>

            <div className="space-y-3">
              {contacts.map((contact) => (
                <div key={contact.id} className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-center">
                  <input
                    type="text"
                    value={contact.contact_name}
                    onChange={(e) =>
                      setContacts((prev) =>
                        prev.map((c) => (c.id === contact.id ? { ...c, contact_name: e.target.value } : c))
                      )
                    }
                    placeholder="Contact name"
                    className="rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 px-3 py-2 text-xs"
                  />
                  <input
                    type="tel"
                    value={contact.phone}
                    onChange={(e) =>
                      setContacts((prev) =>
                        prev.map((c) => (c.id === contact.id ? { ...c, phone: e.target.value } : c))
                      )
                    }
                    placeholder="Phone"
                    className="rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 px-3 py-2 text-xs"
                  />
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={contact.relationship}
                      onChange={(e) =>
                        setContacts((prev) =>
                          prev.map((c) => (c.id === contact.id ? { ...c, relationship: e.target.value } : c))
                        )
                      }
                      placeholder="Relationship"
                      className="flex-1 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 px-3 py-2 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => removeContact(contact.id)}
                      className="p-2 text-ink-muted hover:text-emergency"
                      aria-label="Remove contact"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-medical px-5 py-2.5 text-sm font-semibold text-white hover:bg-medical-hover transition-colors"
            >
              <Save className="h-4 w-4" />
              <span>Save Profile</span>
            </button>
            {saved && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-medical">
                <CheckCircle2 className="h-4 w-4" />
                Saved in Phase 1 Preview
              </span>
            )}
          </div>
        </form>
      </div>
    </AppShell>
  );
}
