
"use client";

import { useEffect } from "react";
import {
  AlertTriangle,
  Server,
  ShieldCheck,
  Wrench,
} from "lucide-react";

export default function MaintenancePopup() {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="maintenance-title"
      aria-describedby="maintenance-description"
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-slate-950/80 p-4 backdrop-blur-md"
    >
      <div className="my-auto w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200/10 bg-white shadow-2xl dark:bg-slate-950">
        {/* Server status bar */}
        <div className="flex items-center justify-between border-b bg-slate-50 px-5 py-3 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="flex items-center gap-2">
            <Server className="size-4 text-slate-500" />
            <span className="text-xs font-semibold tracking-wider text-slate-600 dark:text-slate-400">
              SYSTEM NOTIFICATION
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="size-2 animate-pulse rounded-full bg-amber-500" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Action Required
            </span>
          </div>
        </div>

        <div className="px-6 py-8 sm:px-9 sm:py-10">
          {/* Warning icon */}
          <div className="mb-6 flex justify-center">
            <div className="flex size-20 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10">
              <AlertTriangle
                className="size-10 text-amber-600 dark:text-amber-400"
                strokeWidth={1.5}
              />
            </div>
          </div>

          {/* Main heading */}
          <div className="text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
              Infrastructure Notice
            </p>

            <h1
              id="maintenance-title"
              className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl"
            >
              Server Upgrade Required
            </h1>

            <p
              id="maintenance-description"
              className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-600 dark:text-slate-400"
            >
              Our system has identified that a server infrastructure upgrade
              is required to maintain application stability, security, and
              performance.
            </p>
          </div>

          {/* Notice details */}
          <div className="mt-8 space-y-4 rounded-xl border border-amber-500/20 bg-amber-500/5 p-5">
            <div className="flex items-start gap-3">
              <Wrench className="mt-0.5 size-5 shrink-0 text-amber-600 dark:text-amber-400" />

              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Required Server Maintenance
                </p>

                <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  The current server configuration needs to be upgraded.
                  Please contact the application developer to arrange the
                  necessary infrastructure upgrade.
                </p>
              </div>
            </div>
          </div>

          {/* Required action */}
          <div className="mt-6">
            <p className="text-center text-sm font-semibold text-slate-900 dark:text-white">
              What should you do?
            </p>

            <p className="mt-2 text-center text-sm leading-6 text-slate-600 dark:text-slate-400">
              Please contact the developer for server upgrades, technical
              assistance, and further instructions.
            </p>
          </div>

          {/* Footer */}
          <div className="mt-8 border-t pt-5 dark:border-white/10">
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="size-4 text-emerald-600" />

              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                System notification · Please do not close this page
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
