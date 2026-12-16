import React from "react";
import { cn } from "@/lib/utils";
import type { RequestStatus } from "@/types/database";

const statusStyles: Record<RequestStatus, { label: string; classes: string }> = {
  submitted: {
    label: "Submitted",
    classes: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 border-amber-200 dark:border-amber-800",
  },
  received_by_facility: {
    label: "Received by Facility",
    classes: "bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300 border-sky-200 dark:border-sky-800",
  },
  under_review: {
    label: "Under Review",
    classes: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800",
  },
  accepted_by_facility: {
    label: "Accepted by Facility",
    classes: "bg-medical-light text-medical dark:bg-emerald-900/40 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
  },
  referred: {
    label: "Referred",
    classes: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300 border-purple-200 dark:border-purple-800",
  },
  closed: {
    label: "Closed",
    classes: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700",
  },
};

export function StatusBadge({ status, className }: { status: RequestStatus; className?: string }) {
  const config = statusStyles[status];
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border",
        config.classes,
        className
      )}
    >
      {config.label}
    </span>
  );
}
