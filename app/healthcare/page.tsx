"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Stethoscope, Search, MapPin, ShieldCheck, ArrowUpDown, Loader2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { useAppContext } from "@/components/providers/AppProviders";
import { DEMO_REQUESTS } from "@/lib/demo-data";
import { formatDateTime } from "@/lib/utils";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import type { EmergencyRequest, RequestStatus } from "@/types/database";

const statusOptions: RequestStatus[] = [
  "submitted",
  "received_by_facility",
  "under_review",
  "accepted_by_facility",
  "referred",
  "closed",
];

export default function HealthcareDashboardPage() {
  const { language, t } = useAppContext();
  const isRw = language === "rw";

  const [requests, setRequests] = useState<EmergencyRequest[]>(DEMO_REQUESTS);
  const [isLive, setIsLive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    setLoading(true);
    fetch("/api/healthcare/requests")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.requests) {
          setRequests(data.requests);
          setIsLive(true);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const list = requests.filter((r) => {
      const matchesSearch =
        r.reference_number.toLowerCase().includes(search.toLowerCase()) ||
        (r.patient_name ?? "").toLowerCase().includes(search.toLowerCase()) ||
        r.description.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "all" || r.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    return [...list].sort((a, b) => {
      const tA = new Date(a.created_at).getTime();
      const tB = new Date(b.created_at).getTime();
      return sortOrder === "newest" ? tB - tA : tA - tB;
    });
  }, [requests, search, statusFilter, sortOrder]);

  const updateStatus = async (id: string, nextStatus: RequestStatus) => {
    setStatusMessage(null);

    if (!isLive) {
      setRequests((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: nextStatus, updated_at: new Date().toISOString() } : r))
      );
      setStatusMessage(isRw ? "Byahinduwe muri Demo Mode." : "Updated in Demo Mode.");
      return;
    }

    const res = await fetch("/api/healthcare/requests", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ requestId: id, newStatus: nextStatus }),
    });

    if (res.ok) {
      const json = await res.json();
      setRequests((prev) => prev.map((r) => (r.id === id ? json.request : r)));
      setStatusMessage(isRw ? "Status yahinduwe kandi umurwayi yamenyeshejwe." : "Status updated and patient notified.");
    } else {
      const err = await res.json();
      setStatusMessage(err.error ?? "Unable to update status.");
    }
  };

  return (
    <AppShell
      title={t.nav.healthcare}
      subtitle={
        isRw
          ? "Suzuma ubusabe bw'ubutabazi bwoherejwe ku ivuriro ryawe kandi ugaragaze aho bugeze."
          : "Review facility-assigned emergency requests and update confirmed response statuses."
      }
    >
      <div className="space-y-6">
        <div className="rounded-2xl bg-navy-900 text-white p-4 flex items-start gap-3 text-xs sm:text-sm">
          <ShieldCheck className="h-5 w-5 text-medical shrink-0 mt-0.5" />
          <p>
            <strong>{isRw ? "Uburenganzira Bwihariye:" : "Facility-Scoped Access:"}</strong>{" "}
            {isRw
              ? "Abakozi b'ubuzima bemewe bonyine ni bo babona kandi bagahindura ubusabe bw'ivuriro ryabo."
              : "Approved healthcare professionals only view and update emergency requests assigned to their authorized facility."}
          </p>
        </div>

        {statusMessage && (
          <div className="rounded-xl bg-medical-light dark:bg-emerald-950/40 border border-medical/30 px-4 py-2.5 text-xs font-semibold text-medical">
            {statusMessage}
          </div>
        )}

        <div className="card-surface p-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isRw ? "Shaka nimero y'ubusabe cyangwa ibisobanuro..." : "Search by reference, patient, or description..."}
              className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 pl-10 pr-4 py-2 text-sm"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 px-3.5 py-2 text-sm"
          >
            <option value="all">{isRw ? "Status Zose" : "All Statuses"}</option>
            {statusOptions.map((s) => (
              <option key={s} value={s}>
                {s.replace(/_/g, " ")}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setSortOrder((prev) => (prev === "newest" ? "oldest" : "newest"))}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-navy-700 px-3.5 py-2 text-xs font-semibold"
          >
            <ArrowUpDown className="h-3.5 w-3.5 text-medical" />
            <span>{sortOrder === "newest" ? (isRw ? "Bishya Mbere" : "Newest First") : (isRw ? "Bishaje Mbere" : "Oldest First")}</span>
          </button>
        </div>

        {loading ? (
          <div className="flex items-center gap-2 text-sm text-ink-muted py-6">
            <Loader2 className="h-4 w-4 animate-spin text-medical" />
            <span>Loading requests...</span>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((req) => (
              <div key={req.id} className="card-surface p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <Stethoscope className="h-4 w-4 text-medical" />
                    <span className="font-mono text-sm font-bold text-navy-900 dark:text-white">
                      {req.reference_number}
                    </span>
                    <StatusBadge status={req.status} />
                  </div>
                  <span className="text-xs text-ink-muted dark:text-slate-400">
                    {formatDateTime(req.created_at)}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
                  <div>
                    <p className="text-ink-muted dark:text-slate-400 text-xs">{isRw ? "Umurwayi" : "Patient"}</p>
                    <p className="font-semibold text-navy-900 dark:text-white">{req.patient_name ?? "Patient"}</p>
                  </div>
                  <div>
                    <p className="text-ink-muted dark:text-slate-400 text-xs">{isRw ? "Icyiciro" : "Category"}</p>
                    <p className="font-semibold capitalize text-navy-900 dark:text-white">
                      {req.emergency_category.replace(/_/g, " ")}
                    </p>
                  </div>
                  <div>
                    <p className="text-ink-muted dark:text-slate-400 text-xs">{isRw ? "Aho Ari (GPS)" : "Shared Location"}</p>
                    <p className="inline-flex items-center gap-1 font-mono text-xs text-medical">
                      <MapPin className="h-3.5 w-3.5" />
                      {req.latitude && req.longitude ? `${req.latitude}, ${req.longitude}` : "Not shared"}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-ink dark:text-slate-200 bg-surface-light dark:bg-navy-900 rounded-xl p-3">
                  {req.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-navy-700">
                  <span className="text-xs text-ink-muted dark:text-slate-400">
                    {isRw ? "Hindura Status y'Ivuriro:" : "Update Facility Status:"}
                  </span>
                  <select
                    value={req.status}
                    onChange={(e) => updateStatus(req.id, e.target.value as RequestStatus)}
                    className="rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 px-3 py-1.5 text-xs font-semibold"
                  >
                    {statusOptions.map((s) => (
                      <option key={s} value={s}>
                        {s.replace(/_/g, " ")}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
