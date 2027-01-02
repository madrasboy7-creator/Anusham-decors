"use client";

import { Eye, EyeOff, Pencil, Plus, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteServiceAction, upsertServiceAction } from "@/app/actions/admin";
import type { ServiceOffering, SpecItem } from "@/lib/types";
import { slugify } from "@/lib/validation";
import { ImageUploader } from "./ImageUploader";
import { SpecListEditor } from "./SpecListEditor";
import { ToastBanner } from "./ToastBanner";

interface EditableService {
  id?: string;
  slug: string;
  number_label: string;
  title: string;
  short_title: string;
  description: string;
  additional_note: string;
  specifications: SpecItem[];
  image_url: string;
  image_alt: string;
  storage_path: string | null;
  related_category_slug: string;
  related_catalogue_page: number | null;
  enquiry_product_name: string;
  sort_order: number;
  is_published: boolean;
}

export function ServicesManager({
  initialServices,
}: {
  initialServices: ServiceOffering[];
}) {
  const router = useRouter();
  const [editing, setEditing] = useState<EditableService | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ServiceOffering | null>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setStatus(null);
    const res = await upsertServiceAction({
      ...editing,
      slug: editing.slug || slugify(editing.title),
      short_title: editing.short_title || null,
      additional_note: editing.additional_note || null,
      image_url: editing.image_url || null,
      image_alt: editing.image_alt || null,
      related_category_slug: editing.related_category_slug || null,
      related_catalogue_page: editing.related_catalogue_page || null,
      enquiry_product_name: editing.enquiry_product_name || null,
    });
    setSaving(false);
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Could not save service." });
      return;
    }
    setEditing(null);
    setStatus({ type: "success", message: "Service saved and live website updated." });
    router.refresh();
  }

  async function togglePublish(svc: ServiceOffering) {
    const res = await upsertServiceAction({
      id: svc.id,
      slug: svc.slug,
      number_label: svc.number_label,
      title: svc.title,
      short_title: svc.short_title,
      description: svc.description,
      additional_note: svc.additional_note,
      specifications: Array.isArray(svc.specifications) ? svc.specifications : [],
      image_url: svc.image_url,
      image_alt: svc.image_alt,
      storage_path: svc.storage_path,
      related_category_slug: svc.related_category_slug,
      related_catalogue_page: svc.related_catalogue_page,
      enquiry_product_name: svc.enquiry_product_name,
      sort_order: svc.sort_order,
      is_published: !svc.is_published,
    });
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Failed to update status." });
      return;
    }
    setStatus({
      type: "success",
      message: `${svc.title} ${svc.is_published ? "unpublished" : "published"}.`,
    });
    router.refresh();
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setSaving(true);
    const res = await deleteServiceAction(deleteTarget.id);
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
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#4c6a24]">
            Specifications Portfolio
          </p>
          <h1 className="mt-1 font-display text-4xl font-normal text-[#1f2817]">
            Services ({initialServices.length})
          </h1>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              slug: "",
              number_label: String(initialServices.length + 1).padStart(2, "0"),
              title: "",
              short_title: "",
              description: "",
              additional_note: "",
              specifications: [],
              image_url: "",
              image_alt: "",
              storage_path: null,
              related_category_slug: "",
              related_catalogue_page: null,
              enquiry_product_name: "",
              sort_order: initialServices.length + 1,
              is_published: true,
            })
          }
          className="inline-flex items-center gap-1.5 rounded-sm bg-[#326009] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#f8f7f0] hover:bg-[#4c6a24]"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Service
        </button>
      </div>

      <ToastBanner status={status} onDismiss={() => setStatus(null)} />

      <div className="overflow-x-auto rounded-sm border border-[#1f2817]/10 bg-[#ffffff]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#1f2817]/10 bg-[#f8f7f0] text-[0.68rem] uppercase tracking-[0.15em] text-[#56614a]">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Specs</th>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1f2817]/8">
            {initialServices.map((svc) => (
              <tr key={svc.id} className="hover:bg-[#f8f7f0]/50">
                <td className="px-4 py-3 text-xs text-[#56614a]">{svc.number_label}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {svc.image_url ? (
                      <img
                        src={svc.image_url}
                        alt={svc.image_alt || svc.title}
                        className="h-10 w-14 rounded-sm border border-[#1f2817]/10 object-cover"
                      />
                    ) : null}
                    <div>
                      <p className="font-medium text-[#1f2817]">{svc.title}</p>
                      <p className="text-xs text-[#56614a]">/{svc.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-[#56614a]">
                  {Array.isArray(svc.specifications) ? svc.specifications.length : 0} rows
                </td>
                <td className="px-4 py-3 text-xs">{svc.sort_order}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-sm px-2 py-0.5 text-[0.68rem] uppercase tracking-[0.1em] ${
                      svc.is_published
                        ? "bg-[#b3d38e] text-[#214006]"
                        : "bg-[#eef0e5] text-[#56614a]"
                    }`}
                  >
                    {svc.is_published ? "Published" : "Hidden"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => togglePublish(svc)}
                      aria-label={svc.is_published ? "Unpublish service" : "Publish service"}
                      className="rounded-sm border border-[#1f2817]/15 p-1.5 text-[#56614a] hover:border-[#326009]"
                    >
                      {svc.is_published ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setEditing({
                          id: svc.id,
                          slug: svc.slug,
                          number_label: svc.number_label,
                          title: svc.title,
                          short_title: svc.short_title || "",
                          description: svc.description,
                          additional_note: svc.additional_note || "",
                          specifications: Array.isArray(svc.specifications)
                            ? svc.specifications
                            : [],
                          image_url: svc.image_url || "",
                          image_alt: svc.image_alt || "",
                          storage_path: svc.storage_path,
                          related_category_slug: svc.related_category_slug || "",
                          related_catalogue_page: svc.related_catalogue_page,
                          enquiry_product_name: svc.enquiry_product_name || "",
                          sort_order: svc.sort_order,
                          is_published: svc.is_published,
                        })
                      }
                      aria-label="Edit service"
                      className="rounded-sm border border-[#1f2817]/15 p-1.5 text-[#1f2817] hover:border-[#326009]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(svc)}
                      aria-label="Delete service"
                      className="rounded-sm border border-[#1f2817]/15 p-1.5 text-[#7f2318] hover:border-[#9d3326]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSave}
            className="max-h-[90vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-sm border border-[#1f2817]/15 bg-[#ffffff] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#1f2817]/10 pb-3">
              <h2 className="font-display text-2xl text-[#1f2817]">
                {editing.id ? "Edit Service" : "New Service"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="Close"
                className="p-1 text-[#56614a]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Title *</label>
                <input
                  required
                  value={editing.title}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      title: e.target.value,
                      slug: editing.id ? editing.slug : slugify(e.target.value),
                    })
                  }
                  className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Slug *</label>
                <input
                  required
                  value={editing.slug}
                  onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                  className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Number Label</label>
                <input
                  required
                  value={editing.number_label}
                  onChange={(e) => setEditing({ ...editing, number_label: e.target.value })}
                  className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Display Order</label>
                <input
                  type="number"
                  value={editing.sort_order}
                  onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })}
                  className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Enquiry Product Label</label>
                <input
                  value={editing.enquiry_product_name}
                  onChange={(e) =>
                    setEditing({ ...editing, enquiry_product_name: e.target.value })
                  }
                  className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Related Category Slug</label>
                <input
                  value={editing.related_category_slug}
                  onChange={(e) =>
                    setEditing({ ...editing, related_category_slug: e.target.value })
                  }
                  placeholder="e.g. vertical-blinds"
                  className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Description *</label>
              <textarea
                required
                rows={4}
                value={editing.description}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Additional Note</label>
              <textarea
                rows={2}
                value={editing.additional_note}
                onChange={(e) => setEditing({ ...editing, additional_note: e.target.value })}
                className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
              />
            </div>

            <ImageUploader
              label="Service Photograph"
              folder="services"
              value={editing.image_url}
              storagePath={editing.storage_path}
              onChange={({ url, path }) =>
                setEditing({ ...editing, image_url: url, storage_path: path })
              }
            />

            <div>
              <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Image Alt Text</label>
              <input
                value={editing.image_alt}
                onChange={(e) => setEditing({ ...editing, image_alt: e.target.value })}
                className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
              />
            </div>

            <SpecListEditor
              value={editing.specifications}
              onChange={(specifications) => setEditing({ ...editing, specifications })}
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
                className="rounded-sm bg-[#326009] px-5 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#f8f7f0] disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save Service"}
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
              Delete <strong>{deleteTarget.title}</strong> permanently?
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
