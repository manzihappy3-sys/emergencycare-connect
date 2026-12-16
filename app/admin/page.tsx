"use client";

import React, { useEffect, useState } from "react";
import { Users, Hospital, ShieldCheck, Activity, FileText, Check, X, Loader2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { useAppContext } from "@/components/providers/AppProviders";
import { DEMO_FACILITIES, DEMO_REQUESTS } from "@/lib/demo-data";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { formatDateTime } from "@/lib/utils";

interface PendingStaff {
  id: string;
  full_name: string;
  email: string;
  requested_role: "healthcare_professional" | "facility_admin";
  created_at: string;
}

interface AuditLogItem {
  id: string;
  action: string;
  target_table: string;
  created_at: string;
}

export default function AdminDashboardPage() {
  const { language, t } = useAppContext();
  const isRw = language === "rw";

  const [stats, setStats] = useState({
    users: 0,
    facilities: DEMO_FACILITIES.length,
    requests: DEMO_REQUESTS.length,
    pendingApprovals: 0,
  });
  const [pendingStaff, setPendingStaff] = useState<PendingStaff[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadOverview = () => {
    if (!isSupabaseConfigured()) return;
    setLoading(true);
    fetch("/api/admin/overview")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.stats) {
          setStats(data.stats);
          setPendingStaff(data.pendingStaff ?? []);
          setAuditLogs(data.auditLogs ?? []);
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadOverview();
  }, []);

  const handleStaffDecision = async (staff: PendingStaff, approve: boolean) => {
    setFeedback(null);
    const res = await fetch("/api/admin/overview", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: staff.id,
        approve,
        assignedRole: staff.requested_role,
      }),
    });
    if (res.ok) {
      setFeedback(approve ? "Staff role approved and logged." : "Staff request rejected and logged.");
      loadOverview();
    } else {
      const err = await res.json();
      setFeedback(err.error ?? "Action failed.");
    }
  };

  const statCards = [
    { label: isRw ? "Abakoresha" : "Users", value: stats.users, icon: Users },
    { label: isRw ? "Amavuriro" : "Facilities", value: stats.facilities, icon: Hospital },
    { label: isRw ? "Ubusabe bw'Ubutabazi" : "Emergency Requests", value: stats.requests, icon: Activity },
    { label: isRw ? "Abaganga Bategereje Kwemezwa" : "Pending Staff Approvals", value: stats.pendingApprovals, icon: FileText },
  ];

  return (
    <AppShell
      title={t.nav.admin}
      subtitle={
        isRw
          ? "Gucunga abakoresha, kwemeza abakozi b'ubuzima, amavuriro, n'ubugenzuzi (Audit Logs)."
          : "Platform governance, staff role approvals, facility records, and audit logs."
      }
    >
      <div className="space-y-6">
        <div className="rounded-2xl bg-navy-900 text-white p-4 flex items-start gap-3 text-xs sm:text-sm">
          <ShieldCheck className="h-5 w-5 text-medical shrink-0 mt-0.5" />
          <p>
            <strong>{isRw ? "Ububasha bw'Ubuyobozi:" : "Server-Side Role Authorization:"}</strong>{" "}
            {isRw
              ? "Ibikorwa byose by'ubuyobozi bigenzurwa kuri server kandi bikabikwa muri audit logs."
              : "All administrative actions are enforced server-side and recorded in audit_logs."}
          </p>
        </div>

        {feedback && (
          <div className="rounded-xl bg-medical-light dark:bg-emerald-950/40 border border-medical/30 px-4 py-2.5 text-xs font-semibold text-medical">
            {feedback}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="card-surface p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-ink-muted dark:text-slate-400">{stat.label}</p>
                  <p className="mt-1 text-2xl font-bold text-navy-900 dark:text-white">{stat.value}</p>
                </div>
                <div className="h-10 w-10 rounded-xl bg-surface-light dark:bg-navy-700 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-medical" />
                </div>
              </div>
            );
          })}
        </div>

        {loading && (
          <div className="flex items-center gap-2 text-xs text-ink-muted">
            <Loader2 className="h-4 w-4 animate-spin text-medical" />
            <span>Loading admin data...</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card-surface p-6 space-y-4">
            <h3 className="text-base font-bold text-navy-900 dark:text-white">
              {isRw ? "Abakozi b'Ubuzima Bategereje Kwemezwa" : "Healthcare Staff Approval Queue"}
            </h3>
            {pendingStaff.length === 0 ? (
              <p className="text-xs text-ink-muted dark:text-slate-400">
                {isRw
                  ? "Nta mukozi w'ubuzima utegereje kwemezwa ubu."
                  : "No pending healthcare professional or facility administrator requests."}
              </p>
            ) : (
              <div className="space-y-3">
                {pendingStaff.map((staff) => (
                  <div
                    key={staff.id}
                    className="rounded-xl border border-slate-200 dark:border-navy-700 p-3.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-bold text-navy-900 dark:text-white">{staff.full_name}</p>
                      <p className="text-xs text-ink-muted dark:text-slate-400">
                        {staff.email} &bull; {staff.requested_role.replace(/_/g, " ")}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleStaffDecision(staff, true)}
                        className="inline-flex items-center gap-1 rounded-lg bg-medical px-2.5 py-1.5 text-xs font-semibold text-white"
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>Approve</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStaffDecision(staff, false)}
                        className="inline-flex items-center gap-1 rounded-lg bg-emergency px-2.5 py-1.5 text-xs font-semibold text-white"
                      >
                        <X className="h-3.5 w-3.5" />
                        <span>Reject</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card-surface p-6 space-y-4">
            <h3 className="text-base font-bold text-navy-900 dark:text-white">
              {isRw ? "Ubugenzuzi bw'Ibikorwa (Audit Logs)" : "Audit Logs & Security Monitoring"}
            </h3>
            {auditLogs.length === 0 ? (
              <p className="text-xs text-ink-muted dark:text-slate-400">
                {isRw
                  ? "Nta bikorwa byanditswe mu bugenzuzi kugeza ubu."
                  : "No audit log events recorded yet."}
              </p>
            ) : (
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {auditLogs.map((log) => (
                  <div
                    key={log.id}
                    className="rounded-lg bg-surface-light dark:bg-navy-900 px-3 py-2 flex items-center justify-between text-xs"
                  >
                    <span className="font-mono font-semibold text-navy-900 dark:text-white">{log.action}</span>
                    <span className="text-ink-muted dark:text-slate-400">{formatDateTime(log.created_at)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
