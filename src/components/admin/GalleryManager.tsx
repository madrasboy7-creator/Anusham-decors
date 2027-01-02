"use client";

import { Eye, EyeOff, Loader2, Pencil, Trash2, UploadCloud, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import {
  deleteGalleryItemAction,
  upsertGalleryItemAction,
} from "@/app/actions/admin";
import type { GalleryItem } from "@/lib/types";
import { ImageUploader } from "./ImageUploader";
import { ToastBanner } from "./ToastBanner";

interface PendingUpload {
  localId: string;
  file: File;
  previewUrl: string;
  title: string;
  caption: string;
  category: string;
}

export function GalleryManager({
  initialItems,
}: {
  initialItems: GalleryItem[];
}) {
  const router = useRouter();
  const multiInputRef = useRef<HTMLInputElement>(null);
  const [collection, setCollection] = useState<"project_gallery" | "about_archive">(
    "project_gallery"
  );
  const [pending, setPending] = useState<PendingUpload[]>([]);
  const [uploadingBatch, setUploadingBatch] = useState(false);
  const [editing, setEditing] = useState<GalleryItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<GalleryItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const visibleItems = useMemo(
    () => initialItems.filter((i) => i.collection === collection),
    [initialItems, collection]
  );

  function handleMultiSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const next = files.map((file) => {
      const base = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
      return {
        localId: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        file,
        previewUrl: URL.createObjectURL(file),
        title: base || "Project Installation",
        caption: base || "Project Installation",
        category:
          collection === "about_archive" ? "About Archive" : "Project Installation",
      };
    });
    setPending((prev) => [...prev, ...next]);
    if (multiInputRef.current) multiInputRef.current.value = "";
  }

  async function savePendingBatch() {
    if (!pending.length) return;
    setUploadingBatch(true);
    setStatus(null);
    let saved = 0;
    const errors: string[] = [];

    for (let i = 0; i < pending.length; i++) {
      const item = pending[i];
      try {
        const fd = new FormData();
        fd.append("file", item.file);
        fd.append("folder", "gallery");
        const upRes = await fetch("/api/admin/upload", { method: "POST", body: fd });
        const upData = await upRes.json();
        if (!upRes.ok) {
          errors.push(`${item.file.name}: ${upData?.error || "Upload failed"}`);
          continue;
        }
        const saveRes = await upsertGalleryItemAction({
          title: item.title,
          caption: item.caption || null,
          description: null,
          category: item.category || "Project Installation",
          collection,
          image_url: upData.url,
          image_alt: item.caption || item.title,
          storage_path: upData.path,
          sort_order: visibleItems.length + i + 1,
          is_published: true,
        });
        if (!saveRes.ok) {
          errors.push(`${item.file.name}: ${saveRes.error}`);
        } else {
          saved++;
          URL.revokeObjectURL(item.previewUrl);
        }
      } catch {
        errors.push(`${item.file.name}: Network error`);
      }
    }

    setPending([]);
    setUploadingBatch(false);
    if (errors.length) {
      setStatus({
        type: "error",
        message: `Uploaded ${saved} image(s). Errors: ${errors.join("; ")}`,
      });
    } else {
      setStatus({
        type: "success",
        message: `Uploaded and published ${saved} photograph(s) to ${collection.replace("_", " ")}.`,
      });
    }
    router.refresh();
  }

  async function saveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    const res = await upsertGalleryItemAction({
      id: editing.id,
      title: editing.title,
      caption: editing.caption,
      description: editing.description,
      category: editing.category,
      collection: editing.collection,
      image_url: editing.image_url,
      image_alt: editing.image_alt,
      storage_path: editing.storage_path,
      sort_order: editing.sort_order,
      is_published: editing.is_published,
    });
    setSaving(false);
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Update failed." });
      return;
    }
    setEditing(null);
    setStatus({ type: "success", message: "Gallery item saved and live website refreshed." });
    router.refresh();
  }

  async function togglePublish(item: GalleryItem) {
    const res = await upsertGalleryItemAction({
      id: item.id,
      title: item.title,
      caption: item.caption,
      description: item.description,
      category: item.category,
      collection: item.collection,
      image_url: item.image_url,
      image_alt: item.image_alt,
      storage_path: item.storage_path,
      sort_order: item.sort_order,
      is_published: !item.is_published,
    });
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Toggle failed." });
      return;
    }
    setStatus({
      type: "success",
      message: `${item.title} ${item.is_published ? "hidden" : "published"}.`,
    });
    router.refresh();
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setSaving(true);
    const res = await deleteGalleryItemAction(deleteTarget.id);
    setSaving(false);
    setDeleteTarget(null);
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Delete failed." });
      return;
    }
    setStatus({ type: "success", message: `${deleteTarget.title} deleted.` });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#847763]">
            Media Library
          </p>
          <h1 className="mt-1 font-display text-4xl font-normal text-[#21231e]">
            Project Gallery
          </h1>
        </div>

        <div>
          <input
            ref={multiInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={handleMultiSelect}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => multiInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-sm bg-[#3f443a] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#f6f2ea] hover:bg-[#262922]"
          >
            <UploadCloud className="h-4 w-4" />
            Select Multiple Photos
          </button>
        </div>
      </div>

      <ToastBanner status={status} onDismiss={() => setStatus(null)} />

      {/* Pending Batch Previews */}
      {pending.length > 0 ? (
        <section className="rounded-sm border border-[#3f443a]/30 bg-[#ece4d7]/55 p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl text-[#21231e]">
              Ready to Upload ({pending.length})
            </h2>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  pending.forEach((p) => URL.revokeObjectURL(p.previewUrl));
                  setPending([]);
                }}
                className="rounded-sm border border-[#21231e]/20 bg-white px-3.5 py-2 text-xs uppercase tracking-[0.12em]"
              >
                Clear Queue
              </button>
              <button
                type="button"
                disabled={uploadingBatch}
                onClick={savePendingBatch}
                className="inline-flex items-center gap-2 rounded-sm bg-[#3f443a] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#f6f2ea] disabled:opacity-60"
              >
                {uploadingBatch ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
                {uploadingBatch ? "Uploading..." : "Upload & Publish All"}
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pending.map((item) => (
              <div
                key={item.localId}
                className="space-y-2.5 rounded-sm border border-[#21231e]/12 bg-white p-3"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[#ece4d7]">
                  <img
                    src={item.previewUrl}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    aria-label="Remove queued photo"
                    onClick={() => {
                      URL.revokeObjectURL(item.previewUrl);
                      setPending((prev) => prev.filter((p) => p.localId !== item.localId));
                    }}
                    className="absolute right-2 top-2 rounded-full bg-black/60 p-1 text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <input
                  value={item.title}
                  onChange={(e) =>
                    setPending((prev) =>
                      prev.map((p) =>
                        p.localId === item.localId ? { ...p, title: e.target.value } : p
                      )
                    )
                  }
                  placeholder="Title"
                  className="w-full rounded-sm border border-[#21231e]/15 px-2.5 py-1.5 text-xs"
                />
                <input
                  value={item.caption}
                  onChange={(e) =>
                    setPending((prev) =>
                      prev.map((p) =>
                        p.localId === item.localId ? { ...p, caption: e.target.value } : p
                      )
                    )
                  }
                  placeholder="Caption"
                  className="w-full rounded-sm border border-[#21231e]/15 px-2.5 py-1.5 text-xs"
                />
                <input
                  value={item.category}
                  onChange={(e) =>
                    setPending((prev) =>
                      prev.map((p) =>
                        p.localId === item.localId ? { ...p, category: e.target.value } : p
                      )
                    )
                  }
                  placeholder="Category"
                  className="w-full rounded-sm border border-[#21231e]/15 px-2.5 py-1.5 text-xs"
                />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Collection Switcher */}
      <div className="flex gap-2 border-b border-[#21231e]/12">
        <button
          type="button"
          onClick={() => setCollection("project_gallery")}
          className={`border-b-2 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] ${
            collection === "project_gallery"
              ? "border-[#3f443a] text-[#21231e]"
              : "border-transparent text-[#66655d]"
          }`}
        >
          Project Gallery ({initialItems.filter((i) => i.collection === "project_gallery").length})
        </button>
        <button
          type="button"
          onClick={() => setCollection("about_archive")}
          className={`border-b-2 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] ${
            collection === "about_archive"
              ? "border-[#3f443a] text-[#21231e]"
              : "border-transparent text-[#66655d]"
          }`}
        >
          About Archive ({initialItems.filter((i) => i.collection === "about_archive").length})
        </button>
      </div>

      {/* Existing Items Grid */}
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {visibleItems.map((item) => (
          <div
            key={item.id}
            className="flex flex-col overflow-hidden rounded-sm border border-[#21231e]/10 bg-[#fcfaf6]"
          >
            <div className="relative aspect-[4/3] bg-[#ece4d7]">
              <img
                src={item.image_url}
                alt={item.image_alt}
                className="h-full w-full object-cover"
              />
              {!item.is_published ? (
                <span className="absolute left-2 top-2 rounded-sm bg-[#21231e]/85 px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.12em] text-white">
                  Hidden
                </span>
              ) : null}
            </div>
            <div className="flex flex-1 flex-col p-3.5">
              <p className="truncate text-sm font-medium text-[#21231e]">{item.title}</p>
              <p className="mt-0.5 truncate text-xs text-[#66655d]">
                {item.category} · #{item.sort_order}
              </p>
              <div className="mt-3 flex justify-end gap-1.5 border-t border-[#21231e]/8 pt-2.5">
                <button
                  type="button"
                  onClick={() => togglePublish(item)}
                  aria-label={item.is_published ? "Hide image" : "Publish image"}
                  className="rounded-sm border border-[#21231e]/15 p-1.5 text-[#5c5d55]"
                >
                  {item.is_published ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(item)}
                  aria-label="Edit image"
                  className="rounded-sm border border-[#21231e]/15 p-1.5 text-[#21231e]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  aria-label="Delete image"
                  className="rounded-sm border border-[#21231e]/15 p-1.5 text-[#7f2318]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {editing ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <form
            onSubmit={saveEdit}
            className="max-h-[90vh] w-full max-w-xl space-y-4 overflow-y-auto rounded-sm border border-[#21231e]/15 bg-[#fcfaf6] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#21231e]/10 pb-3">
              <h2 className="font-display text-2xl text-[#21231e]">Edit Gallery Photo</h2>
              <button type="button" onClick={() => setEditing(null)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>

            <ImageUploader
              label="Photograph"
              folder="gallery"
              value={editing.image_url}
              storagePath={editing.storage_path}
              onChange={({ url, path }) =>
                setEditing({ ...editing, image_url: url, storage_path: path })
              }
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Title *</label>
                <input
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Category *</label>
                <input
                  required
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Caption</label>
                <input
                  value={editing.caption || ""}
                  onChange={(e) => setEditing({ ...editing, caption: e.target.value })}
                  className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Display Order</label>
                <input
                  type="number"
                  value={editing.sort_order}
                  onChange={(e) =>
                    setEditing({ ...editing, sort_order: Number(e.target.value) })
                  }
                  className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Alt Text *</label>
              <input
                required
                value={editing.image_alt}
                onChange={(e) => setEditing({ ...editing, image_alt: e.target.value })}
                className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Description</label>
              <textarea
                rows={2}
                value={editing.description || ""}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editing.is_published}
                onChange={(e) => setEditing({ ...editing, is_published: e.target.checked })}
              />
              Published
            </label>

            <div className="flex justify-end gap-2 border-t border-[#21231e]/10 pt-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-sm border border-[#21231e]/20 px-4 py-2 text-xs uppercase tracking-[0.14em]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-sm bg-[#3f443a] px-5 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#f6f2ea]"
              >
                {saving ? "Saving..." : "Save Photo"}
              </button>
            </div>
          </form>
        </div>
      ) : null}

      {deleteTarget ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="w-full max-w-md rounded-sm border border-[#21231e]/15 bg-[#fcfaf6] p-6 shadow-2xl">
            <h2 className="font-display text-2xl text-[#21231e]">Confirm Delete</h2>
            <p className="mt-2 text-sm text-[#5c5d55]">
              Delete <strong>{deleteTarget.title}</strong> permanently?
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-sm border border-[#21231e]/20 px-4 py-2 text-xs uppercase tracking-[0.14em]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={confirmDelete}
                className="rounded-sm bg-[#9d3326] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white"
              >
                {saving ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
