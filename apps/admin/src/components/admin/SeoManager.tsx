"use client";

import { Pencil, Plus, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  deleteSeoMetadataAction,
  upsertSeoMetadataAction,
} from "@/app/actions/admin";
import type { SeoMetadata } from "@/lib/types";
import { ImageUploader } from "./ImageUploader";
import { ToastBanner } from "./ToastBanner";

export function SeoManager({ initialEntries }: { initialEntries: SeoMetadata[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<{
    id?: string;
    page_path: string;
    title: string;
    description: string;
    og_title: string;
    og_description: string;
    og_image_url: string;
    canonical_path: string;
    robots_index: boolean;
  } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SeoMetadata | null>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    const res = await upsertSeoMetadataAction({
      ...editing,
      og_title: editing.og_title || null,
      og_description: editing.og_description || null,
      og_image_url: editing.og_image_url || null,
      canonical_path: editing.canonical_path || null,
    });
    setSaving(false);
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Save failed." });
      return;
    }
    setEditing(null);
    setStatus({ type: "success", message: "SEO metadata saved and live site refreshed." });
    router.refresh();
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setSaving(true);
    const res = await deleteSeoMetadataAction(deleteTarget.id);
    setSaving(false);
    setDeleteTarget(null);
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Delete failed." });
      return;
    }
    setStatus({ type: "success", message: "SEO entry deleted." });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#4c6a24]">
            Search &amp; Social Previews
          </p>
          <h1 className="mt-1 font-display text-4xl font-normal text-[#1f2817]">
            SEO Metadata
          </h1>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              page_path: "/",
              title: "",
              description: "",
              og_title: "",
              og_description: "",
              og_image_url: "",
              canonical_path: "",
              robots_index: true,
            })
          }
          className="inline-flex items-center gap-1.5 rounded-sm bg-[#326009] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#f8f7f0]"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Route SEO
        </button>
      </div>

      <ToastBanner status={status} onDismiss={() => setStatus(null)} />

      <div className="divide-y divide-[#1f2817]/10 rounded-sm border border-[#1f2817]/10 bg-[#ffffff]">
        {initialEntries.map((entry) => (
          <div key={entry.id} className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-start">
            <div className="space-y-1">
              <span className="inline-block rounded-sm bg-[#f0efe4] px-2.5 py-0.5 font-mono text-xs text-[#326009]">
                {entry.page_path}
              </span>
              <h2 className="pt-1 font-medium text-[#1f2817]">{entry.title}</h2>
              <p className="max-w-3xl text-xs leading-relaxed text-[#56614a]">
                {entry.description}
              </p>
            </div>
            <div className="flex shrink-0 gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setEditing({
                    id: entry.id,
                    page_path: entry.page_path,
                    title: entry.title,
                    description: entry.description,
                    og_title: entry.og_title || "",
                    og_description: entry.og_description || "",
                    og_image_url: entry.og_image_url || "",
                    canonical_path: entry.canonical_path || "",
                    robots_index: entry.robots_index,
                  })
                }
                aria-label="Edit SEO metadata"
                className="rounded-sm border border-[#1f2817]/15 p-2"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(entry)}
                aria-label="Delete SEO metadata"
                className="rounded-sm border border-[#1f2817]/15 p-2 text-[#7f2318]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <form
            onSubmit={handleSave}
            className="max-h-[90vh] w-full max-w-xl space-y-4 overflow-y-auto rounded-sm border border-[#1f2817]/15 bg-[#ffffff] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#1f2817]/10 pb-3">
              <h2 className="font-display text-2xl text-[#1f2817]">Edit SEO Metadata</h2>
              <button type="button" onClick={() => setEditing(null)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>

            <input
              required
              placeholder="Page path (e.g. /about)"
              value={editing.page_path}
              onChange={(e) => setEditing({ ...editing, page_path: e.target.value })}
              className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 font-mono text-sm"
            />
            <input
              required
              placeholder="Meta Title *"
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
            />
            <textarea
              required
              rows={3}
              placeholder="Meta Description *"
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
            />
            <input
              placeholder="OpenGraph Title (optional)"
              value={editing.og_title}
              onChange={(e) => setEditing({ ...editing, og_title: e.target.value })}
              className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
            />
            <textarea
              rows={2}
              placeholder="OpenGraph Description (optional)"
              value={editing.og_description}
              onChange={(e) => setEditing({ ...editing, og_description: e.target.value })}
              className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
            />
            <ImageUploader
              label="OpenGraph Image"
              folder="seo"
              value={editing.og_image_url}
              onChange={({ url }) => setEditing({ ...editing, og_image_url: url })}
            />
            <input
              placeholder="Canonical Path (optional, e.g. /about)"
              value={editing.canonical_path}
              onChange={(e) => setEditing({ ...editing, canonical_path: e.target.value })}
              className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
            />
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editing.robots_index}
                onChange={(e) => setEditing({ ...editing, robots_index: e.target.checked })}
              />
              Allow search engine indexing
            </label>
            <div className="flex justify-end gap-2 border-t border-[#1f2817]/10 pt-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-sm border border-[#1f2817]/20 px-4 py-2 text-xs uppercase tracking-[0.14em]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-sm bg-[#326009] px-5 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#f8f7f0]"
              >
                {saving ? "Saving..." : "Save SEO"}
              </button>
            </div>
          </form>
        </div>
      ) : null}

      {deleteTarget ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="w-full max-w-md rounded-sm border border-[#1f2817]/15 bg-[#ffffff] p-6 shadow-2xl">
            <h2 className="font-display text-2xl text-[#1f2817]">Confirm Delete</h2>
            <p className="mt-2 text-sm text-[#56614a]">
              Delete SEO metadata for <strong>{deleteTarget.page_path}</strong>?
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-sm border border-[#1f2817]/20 px-4 py-2 text-xs uppercase tracking-[0.14em]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={saving}
                className="rounded-sm bg-[#9d3326] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
