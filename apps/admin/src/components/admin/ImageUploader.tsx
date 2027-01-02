"use client";

import { Loader2, Trash2, UploadCloud } from "lucide-react";
import { useRef, useState } from "react";

export function ImageUploader({
  label = "Image",
  folder,
  value,
  storagePath,
  onChange,
}: {
  label?: string;
  folder:
    | "products"
    | "categories"
    | "services"
    | "gallery"
    | "clients"
    | "sections"
    | "brand"
    | "seo";
  value: string;
  storagePath?: string | null;
  onChange: (next: { url: string; path: string | null }) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || "Upload failed.");
      } else {
        onChange({ url: data.url, path: data.path });
      }
    } catch {
      setError("Network error during upload.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-2">
      <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#326009]">
        {label}
      </span>

      <div className="flex flex-col gap-3 rounded-sm border border-[#326009]/15 bg-white p-3 sm:flex-row sm:items-center">
        {value ? (
          <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-sm border border-[#326009]/15 bg-[#f8f7f0]">
            <img src={value} alt="Preview" className="h-full w-full object-cover" />
          </div>
        ) : (
          <div className="flex h-20 w-28 shrink-0 items-center justify-center rounded-sm border border-dashed border-[#326009]/25 bg-[#f8f7f0] text-[0.68rem] uppercase tracking-[0.12em] text-[#56614a]">
            No Image
          </div>
        )}

        <div className="flex flex-1 flex-col gap-2">
          <input
            type="text"
            value={value}
            onChange={(e) =>
              onChange({ url: e.target.value, path: storagePath || null })
            }
            placeholder="/images/... or uploaded Storage URL"
            className="w-full rounded-sm border border-[#326009]/20 bg-[#f8f7f0]/60 px-3 py-1.5 text-xs text-[#1f2817] focus:border-[#326009] focus:bg-white focus:outline-none"
          />
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#326009] px-3 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-white transition hover:bg-[#4c6a24] disabled:opacity-60"
            >
              {uploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <UploadCloud className="h-3.5 w-3.5" />
              )}
              {uploading ? "Uploading..." : "Upload Image"}
            </button>
            {value ? (
              <button
                type="button"
                onClick={() => onChange({ url: "", path: null })}
                className="inline-flex items-center gap-1 rounded-sm border border-[#326009]/20 px-2.5 py-1.5 text-[0.7rem] uppercase tracking-[0.12em] text-[#56614a] hover:border-[#9d3326] hover:text-[#9d3326]"
              >
                <Trash2 className="h-3 w-3" />
                Clear
              </button>
            ) : null}
            <span className="text-[0.68rem] text-[#56614a]">
              JPG, PNG, WebP or AVIF · Max 5 MB
            </span>
          </div>
          {error ? (
            <p className="text-xs text-[#9d3326]" role="alert">
              {error}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
