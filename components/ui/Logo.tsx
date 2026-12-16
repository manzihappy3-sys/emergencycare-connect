import React from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
  darkText?: boolean;
}

export function Logo({ className, showText = true, darkText = true }: LogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="EmergencyCare Connect Logo"
        className="shrink-0"
      >
        {/* Shield / Rounded Base in Deep Navy */}
        <rect width="40" height="40" rx="10" fill="#101C32" />
        {/* Medical Cross */}
        <path
          d="M17 8.5C17 7.94772 17.4477 7.5 18 7.5H22C22.5523 7.5 23 7.94772 23 8.5V17H31.5C32.0523 17 32.5 17.4477 32.5 18V22C32.5 22.5523 32.0523 23 31.5 23H23V31.5C23 32.0523 22.5523 32.5 22 32.5H18C17.4477 32.5 17 32.0523 17 31.5V23H8.5C7.94772 23 7.5 22.5523 7.5 22V18C7.5 17.4477 7.94772 17 8.5 17H17V8.5Z"
          fill="#17243B"
          stroke="#2D4268"
          strokeWidth="1"
        />
        {/* Heart Pulse Waveform */}
        <path
          d="M7.5 20H13.5L16.2 13.5L19.5 26.5L22.8 16.5L25 20H32.5"
          stroke="#E53945"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Connection Nodes */}
        <circle cx="8" cy="20" r="2.2" fill="#16A36A" />
        <circle cx="32" cy="20" r="2.2" fill="#16A36A" />
        <circle cx="20" cy="8" r="1.8" fill="#FFFFFF" />
      </svg>

      {showText && (
        <div className="flex flex-col leading-tight">
          <span
            className={cn(
              "text-base font-bold tracking-tight",
              darkText ? "text-navy-900 dark:text-white" : "text-white"
            )}
          >
            EmergencyCare <span className="text-emergency">Connect</span>
          </span>
          <span
            className={cn(
              "text-[10px] font-medium tracking-wide uppercase",
              darkText ? "text-ink-muted dark:text-slate-400" : "text-slate-300"
            )}
          >
            Every Second Matters
          </span>
        </div>
      )}
    </div>
  );
}
