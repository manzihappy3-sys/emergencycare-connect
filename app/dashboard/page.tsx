"use client";

import React from "react";
import Link from "next/link";
import {
  AlertCircle,
  Bot,
  Hospital,
  UserCheck,
  Bell,
  Phone,
  Clock,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DEMO_FACILITIES, DEMO_REQUESTS } from "@/lib/demo-data";
import { formatDateTime } from "@/lib/utils";

export default function PatientDashboardPage() {
  return (
    <AppShell
      title="Patient Dashboard"
      subtitle="Welcome to EmergencyCare Connect — coordinate urgent information and track requests."
    >
      <div className="space-y-6">
        {/* Urgent Emergency Banner */}
        <div className="rounded-2xl bg-navy-900 text-white p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-card">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-emergency/20 border border-emergency/40 px-3 py-1 text-xs font-semibold text-red-200">
              <ShieldAlert className="h-3.5 w-3.5 text-emergency" />
              <span>Emergency Assistance</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold">Need Urgent Healthcare Coordination?</h2>
            <p className="text-sm text-slate-300">
              Submit a structured emergency request to share your situation and location with a participating facility.
              For life-threatening emergencies, call <strong className="text-white">112 / 912</strong> immediately.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/emergency"
              className="inline-flex items-center gap-2 rounded-xl bg-emergency px-5 py-3 text-sm font-bold text-white shadow-emergency hover:bg-emergency-hover transition-colors"
            >
              <AlertCircle className="h-4 w-4" />
              <span>New Emergency Request</span>
            </Link>
            <Link
              href="/assistant"
              className="inline-flex items-center gap-2 rounded-xl bg-navy-800 border border-navy-600 px-4 py-3 text-sm font-semibold text-white hover:bg-navy-700 transition-colors"
            >
              <Bot className="h-4 w-4 text-medical" />
              <span>AI Assistant</span>
            </Link>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Request History */}
          <div className="lg:col-span-2 card-surface p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-medical" />
                <h3 className="text-base font-bold text-navy-900 dark:text-white">
                  Emergency Request History (Demo)
                </h3>
              </div>
              <Link href="/emergency" className="text-xs font-semibold text-medical hover:underline">
                + Submit New
              </Link>
            </div>

            <div className="space-y-3">
              {DEMO_REQUESTS.map((req) => (
                <div
                  key={req.id}
                  className="rounded-xl border border-slate-200 dark:border-navy-700 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-bold text-navy-900 dark:text-white">
                        {req.reference_number}
                      </span>
                      <StatusBadge status={req.status} />
                    </div>
                    <p className="text-sm text-ink dark:text-slate-200">{req.description}</p>
                    <p className="text-xs text-ink-muted dark:text-slate-400">
                      {formatDateTime(req.created_at)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Notifications + Profile + Contacts */}
          <div className="space-y-6">
            <div className="card-surface p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-emergency" />
                  <h3 className="text-sm font-bold text-navy-900 dark:text-white">Notifications</h3>
                </div>
                <span className="text-[11px] font-semibold bg-surface-light dark:bg-navy-700 px-2 py-0.5 rounded-full">
                  Demo Mode
                </span>
              </div>
              <p className="text-xs text-ink-muted dark:text-slate-400 leading-relaxed">
                Status updates from participating facilities will appear here once Supabase notifications are connected
                in Phase 2.
              </p>
            </div>

            <div className="card-surface p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <UserCheck className="h-4 w-4 text-medical" />
                  <h3 className="text-sm font-bold text-navy-900 dark:text-white">Emergency Profile</h3>
                </div>
                <Link href="/profile" className="text-xs font-semibold text-medical hover:underline">
                  Edit
                </Link>
              </div>
              <p className="text-xs text-ink-muted dark:text-slate-400">
                Keep allergies, critical medical notes, and trusted contacts up to date for faster coordination.
              </p>
              <Link
                href="/profile"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 dark:text-white hover:text-medical"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Manage Emergency Contacts</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Nearby Facilities Preview */}
        <div className="card-surface p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Hospital className="h-5 w-5 text-medical" />
              <h3 className="text-base font-bold text-navy-900 dark:text-white">
                Nearby Healthcare Facilities (Sample Data)
              </h3>
            </div>
            <Link href="/hospitals" className="text-xs font-semibold text-medical hover:underline">
              Open Map View
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {DEMO_FACILITIES.map((fac) => (
              <div key={fac.id} className="rounded-xl border border-slate-200 dark:border-navy-700 p-4 space-y-1.5">
                <p className="text-xs font-semibold text-medical">{fac.facility_type}</p>
                <p className="text-sm font-bold text-navy-900 dark:text-white">{fac.facility_name}</p>
                <p className="text-xs text-ink-muted dark:text-slate-400">{fac.address}</p>
                <p className="text-xs font-mono text-ink dark:text-slate-300">{fac.phone}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
