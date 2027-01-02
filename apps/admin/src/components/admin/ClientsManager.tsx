"use client";

import { Eye, EyeOff, Pencil, Plus, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  deleteClientLogoAction,
  upsertClientLogoAction,
} from "@/app/actions/admin";
import type { ClientLogo } from "@/lib/types";
import { ImageUploader } from "./ImageUploader";
import { ToastBanner } from "./ToastBanner";

export function ClientsManager({ initialLogos }: { initialLogos: ClientLogo[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<{
    id?: string;
    name: string;
    logo_url: string;
    alt_text: string;
    storage_path: string | null;
    sort_order: number;
    is_published: boolean;
  } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ClientLogo | null>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    const res = await upsertClientLogoAction(editing);
    setSaving(false);
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Save failed." });
      return;
    }
    setEditing(null);
    setStatus({ type: "success", message: "Client logo saved and live marquee updated." });
    router.refresh();
  }

  async function togglePublish(logo: ClientLogo) {
    const res = await upsertClientLogoAction({
      id: logo.id,
      name: logo.name,
      logo_url: logo.logo_url,
      alt_text: logo.alt_text,
      storage_path: logo.storage_path,
      sort_order: logo.sort_order,
      is_published: !logo.is_published,
    });
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Toggle failed." });
      return;
    }
    setStatus({
      type: "success",
      message: `${logo.name} ${logo.is_published ? "hidden" : "published"}.`,
    });
    router.refresh();
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setSaving(true);
    const res = await deleteClientLogoAction(deleteTarget.id);
    setSaving(false);
    setDeleteTarget(null);
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Delete failed." });
      return;
    }
    setStatus({ type: "success", message: `${deleteTarget.name} deleted.` });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#4c6a24]">
            Clientele Marquee
          </p>
          <h1 className="mt-1 font-display text-4xl font-normal text-[#1f2817]">
            Client Logos ({initialLogos.length})
          </h1>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              name: "",
              logo_url: "",
              alt_text: "",
              storage_path: null,
              sort_order: initialLogos.length + 1,
              is_published: true,
            })
          }
          className="inline-flex items-center gap-1.5 rounded-sm bg-[#326009] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#f8f7f0]"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Client Logo
        </button>
      </div>

      <ToastBanner status={status} onDismiss={() => setStatus(null)} />

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {initialLogos.map((logo) => (
          <div
            key={logo.id}
            className="flex flex-col rounded-sm border border-[#1f2817]/10 bg-[#ffffff] p-4"
          >
            <div className="flex h-24 items-center justify-center rounded-sm border border-[#1f2817]/8 bg-white p-3">
              <img
                src={logo.logo_url}
                alt={logo.alt_text}
                className="max-h-16 w-auto object-contain"
              />
            </div>
            <p className="mt-3 truncate text-sm font-medium text-[#1f2817]">
              {logo.name}
            </p>
            <p className="text-xs text-[#56614a]">
              Order #{logo.sort_order} · {logo.is_published ? "Published" : "Hidden"}
            </p>
            <div className="mt-3 flex justify-end gap-1.5 border-t border-[#1f2817]/8 pt-2.5">
              <button
                type="button"
                onClick={() => togglePublish(logo)}
                aria-label="Toggle publish"
                className="rounded-sm border border-[#1f2817]/15 p-1.5"
              >
                {logo.is_published ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() =>
                  setEditing({
                    id: logo.id,
                    name: logo.name,
                    logo_url: logo.logo_url,
                    alt_text: logo.alt_text,
                    storage_path: logo.storage_path,
                    sort_order: logo.sort_order,
                    is_published: logo.is_published,
                  })
                }
                aria-label="Edit client logo"
                className="rounded-sm border border-[#1f2817]/15 p-1.5"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(logo)}
                aria-label="Delete client logo"
                className="rounded-sm border border-[#1f2817]/15 p-1.5 text-[#7f2318]"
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
            className="w-full max-w-lg space-y-4 rounded-sm border border-[#1f2817]/15 bg-[#ffffff] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#1f2817]/10 pb-3">
              <h2 className="font-display text-2xl text-[#1f2817]">
                {editing.id ? "Edit Client Logo" : "New Client Logo"}
              </h2>
              <button type="button" onClick={() => setEditing(null)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>

            <ImageUploader
              label="Logo Image *"
              folder="clients"
              value={editing.logo_url}
              storagePath={editing.storage_path}
              onChange={({ url, path }) =>
                setEditing({ ...editing, logo_url: url, storage_path: path })
              }
            />

            <input
              required
              placeholder="Client name *"
              value={editing.name}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  name: e.target.value,
                  alt_text: editing.alt_text || e.target.value,
                })
              }
              className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
            />
            <input
              required
              placeholder="Alt text *"
              value={editing.alt_text}
              onChange={(e) => setEditing({ ...editing, alt_text: e.target.value })}
              className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
            />
            <input
              type="number"
              placeholder="Display order"
              value={editing.sort_order}
              onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })}
              className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
            />
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editing.is_published}
                onChange={(e) => setEditing({ ...editing, is_published: e.target.checked })}
              />
              Published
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
                {saving ? "Saving..." : "Save Logo"}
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
              Delete <strong>{deleteTarget.name}</strong> permanently?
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
