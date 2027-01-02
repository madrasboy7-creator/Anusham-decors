"use client";

import { Plus, Trash2 } from "lucide-react";
import type { SpecItem } from "@/lib/types";

export function SpecListEditor({
  value,
  onChange,
  label = "Technical Specifications",
}: {
  value: SpecItem[];
  onChange: (next: SpecItem[]) => void;
  label?: string;
}) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#326009]">
          {label}
        </span>
        <button
          type="button"
          onClick={() => onChange([...value, { label: "", value: "" }])}
          className="inline-flex items-center gap-1 rounded-sm border border-[#1f2817]/20 bg-white px-2.5 py-1 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-[#1f2817] hover:border-[#326009]"
        >
          <Plus className="h-3 w-3" />
          Add Row
        </button>
      </div>

      {value.length === 0 ? (
        <p className="rounded-sm border border-dashed border-[#1f2817]/15 bg-[#ffffff] px-3 py-2 text-xs text-[#56614a]">
          No specification rows yet.
        </p>
      ) : (
        <div className="space-y-2">
          {value.map((row, idx) => (
            <div key={idx} className="grid gap-2 sm:grid-cols-[180px_1fr_auto]">
              <input
                type="text"
                value={row.label}
                placeholder="Label (e.g. Operation)"
                onChange={(e) => {
                  const next = [...value];
                  next[idx] = { ...next[idx], label: e.target.value };
                  onChange(next);
                }}
                className="rounded-sm border border-[#1f2817]/16 bg-white px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={row.value}
                placeholder="Value (e.g. Manual and motorised)"
                onChange={(e) => {
                  const next = [...value];
                  next[idx] = { ...next[idx], value: e.target.value };
                  onChange(next);
                }}
                className="rounded-sm border border-[#1f2817]/16 bg-white px-3 py-2 text-xs"
              />
              <button
                type="button"
                aria-label="Remove specification row"
                onClick={() => onChange(value.filter((_, i) => i !== idx))}
                className="flex items-center justify-center rounded-sm border border-[#1f2817]/16 px-2.5 py-2 text-[#56614a] hover:border-[#9d3326] hover:text-[#9d3326]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
