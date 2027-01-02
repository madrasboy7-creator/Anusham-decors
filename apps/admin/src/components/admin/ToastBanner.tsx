"use client";

import { AlertCircle, CheckCircle2, X } from "lucide-react";

export function ToastBanner({
  status,
  onDismiss,
}: {
  status: { type: "success" | "error"; message: string } | null;
  onDismiss: () => void;
}) {
  if (!status) return null;
  const isErr = status.type === "error";

  return (
    <div
      role={isErr ? "alert" : "status"}
      className={`mb-6 flex items-start justify-between gap-3 rounded-sm border px-4 py-3 text-sm ${
        isErr
          ? "border-[#9d3326]/30 bg-[#9d3326]/8 text-[#7f2318]"
          : "border-[#326009]/25 bg-[#b3d38e]/25 text-[#214006]"
      }`}
    >
      <div className="flex items-start gap-2.5">
        {isErr ? (
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
        ) : (
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#326009]" />
        )}
        <span>{status.message}</span>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss message"
        className="opacity-65 hover:opacity-100"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
