"use client";

import { Pencil, Plus, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  deletePrincipleAction,
  deleteServiceRegionAction,
  upsertPageSectionAction,
  upsertPrincipleAction,
  upsertServiceRegionAction,
} from "@/app/actions/admin";
import type { PageSection, Principle, ServiceRegion } from "@/lib/types";
import { ImageUploader } from "./ImageUploader";
import { ToastBanner } from "./ToastBanner";

export function ContentManager({
  initialSections,
  initialPrinciples,
  initialRegions,
}: {
  initialSections: PageSection[];
  initialPrinciples: Principle[];
  initialRegions: ServiceRegion[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<"sections" | "principles" | "regions">("sections");
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [saving, setSaving] = useState(false);

  const [editingSection, setEditingSection] = useState<PageSection | null>(null);
  const [sectionMetaText, setSectionMetaText] = useState("{}");

  const [editingPrinciple, setEditingPrinciple] = useState<{
    id?: string;
    number_label: string;
    title: string;
    description: string;
    sort_order: number;
    is_published: boolean;
  } | null>(null);

  const [editingRegion, setEditingRegion] = useState<{
    id?: string;
    name: string;
    state_region: string;
    sort_order: number;
    is_published: boolean;
  } | null>(null);

  const [deleteConfirm, setDeleteConfirm] = useState<{
    kind: "principle" | "region";
    id: string;
    label: string;
  } | null>(null);

  async function saveSection(e: React.FormEvent) {
    e.preventDefault();
    if (!editingSection) return;
    let parsedMeta: Record<string, unknown> = {};
    try {
      const candidate = JSON.parse(sectionMetaText || "{}");
      if (candidate && typeof candidate === "object" && !Array.isArray(candidate)) {
        parsedMeta = candidate as Record<string, unknown>;
      } else {
        setStatus({ type: "error", message: "Metadata must be a valid JSON object." });
        return;
      }
    } catch {
      setStatus({ type: "error", message: "Metadata JSON is invalid. Please check syntax." });
      return;
    }

    setSaving(true);
    const res = await upsertPageSectionAction({
      id: editingSection.id,
      page_slug: editingSection.page_slug,
      section_key: editingSection.section_key,
      eyebrow: editingSection.eyebrow || null,
      title: editingSection.title || null,
      subtitle: editingSection.subtitle || null,
      body: editingSection.body || null,
      secondary_body: editingSection.secondary_body || null,
      quote: editingSection.quote || null,
      image_url: editingSection.image_url || null,
      image_alt: editingSection.image_alt || null,
      storage_path: editingSection.storage_path || null,
      cta_label: editingSection.cta_label || null,
      cta_href: editingSection.cta_href || null,
      secondary_cta_label: editingSection.secondary_cta_label || null,
      secondary_cta_href: editingSection.secondary_cta_href || null,
      metadata: parsedMeta,
      sort_order: editingSection.sort_order,
      is_published: editingSection.is_published,
    });
    setSaving(false);
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Could not save section." });
      return;
    }
    setEditingSection(null);
    setStatus({ type: "success", message: "Page section saved and live site updated." });
    router.refresh();
  }

  async function savePrinciple(e: React.FormEvent) {
    e.preventDefault();
    if (!editingPrinciple) return;
    setSaving(true);
    const res = await upsertPrincipleAction(editingPrinciple);
    setSaving(false);
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Could not save principle." });
      return;
    }
    setEditingPrinciple(null);
    setStatus({ type: "success", message: "Principle saved and live site updated." });
    router.refresh();
  }

  async function saveRegion(e: React.FormEvent) {
    e.preventDefault();
    if (!editingRegion) return;
    setSaving(true);
    const res = await upsertServiceRegionAction({
      ...editingRegion,
      state_region: editingRegion.state_region || null,
    });
    setSaving(false);
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Could not save service region." });
      return;
    }
    setEditingRegion(null);
    setStatus({ type: "success", message: "Service region saved and live site updated." });
    router.refresh();
  }

  async function executeDelete() {
    if (!deleteConfirm) return;
    setSaving(true);
    const res =
      deleteConfirm.kind === "principle"
        ? await deletePrincipleAction(deleteConfirm.id)
        : await deleteServiceRegionAction(deleteConfirm.id);
    setSaving(false);
    setDeleteConfirm(null);
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Delete failed." });
      return;
    }
    setStatus({ type: "success", message: `${deleteConfirm.label} deleted.` });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#847763]">
            Editorial CMS
          </p>
          <h1 className="mt-1 font-display text-4xl font-normal text-[#21231e]">
            Website Content
          </h1>
          <p className="mt-1 text-sm text-[#66655d]">
            Edit Home, About, and Contact sections, guiding principles, and service regions without touching code.
          </p>
        </div>

        <div className="flex gap-2">
          {tab === "principles" ? (
            <button
              type="button"
              onClick={() =>
                setEditingPrinciple({
                  number_label: String(initialPrinciples.length + 1).padStart(2, "0"),
                  title: "",
                  description: "",
                  sort_order: initialPrinciples.length + 1,
                  is_published: true,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#3f443a] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#f6f2ea]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Principle
            </button>
          ) : null}
          {tab === "regions" ? (
            <button
              type="button"
              onClick={() =>
                setEditingRegion({
                  name: "",
                  state_region: "",
                  sort_order: initialRegions.length + 1,
                  is_published: true,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#3f443a] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#f6f2ea]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Region
            </button>
          ) : null}
        </div>
      </div>

      <ToastBanner status={status} onDismiss={() => setStatus(null)} />

      <div className="flex flex-wrap gap-2 border-b border-[#21231e]/12">
        <button
          type="button"
          onClick={() => setTab("sections")}
          className={`border-b-2 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] ${
            tab === "sections"
              ? "border-[#3f443a] text-[#21231e]"
              : "border-transparent text-[#66655d]"
          }`}
        >
          Page Sections ({initialSections.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("principles")}
          className={`border-b-2 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] ${
            tab === "principles"
              ? "border-[#3f443a] text-[#21231e]"
              : "border-transparent text-[#66655d]"
          }`}
        >
          Principles ({initialPrinciples.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("regions")}
          className={`border-b-2 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] ${
            tab === "regions"
              ? "border-[#3f443a] text-[#21231e]"
              : "border-transparent text-[#66655d]"
          }`}
        >
          Service Regions ({initialRegions.length})
        </button>
      </div>

      {tab === "sections" ? (
        <div className="grid gap-4 md:grid-cols-2">
          {initialSections.map((sec) => (
            <article
              key={sec.id}
              className="flex flex-col justify-between rounded-sm border border-[#21231e]/10 bg-[#fcfaf6] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-sm bg-[#ece4d7] px-2.5 py-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#5c5345]">
                    {sec.page_slug} · {sec.section_key}
                  </span>
                  <span className="text-[0.68rem] uppercase tracking-[0.12em] text-[#66655d]">
                    {sec.is_published ? "Published" : "Hidden"}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl text-[#21231e]">
                  {sec.title || sec.quote || sec.section_key}
                </h2>
                {sec.eyebrow ? (
                  <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#847763]">
                    {sec.eyebrow}
                  </p>
                ) : null}
                {sec.body ? (
                  <p className="mt-2 line-clamp-3 text-sm text-[#5c5d55]">{sec.body}</p>
                ) : null}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#21231e]/8 pt-3">
                {sec.image_url ? (
                  <img
                    src={sec.image_url}
                    alt={sec.image_alt || ""}
                    className="h-9 w-14 rounded-sm border border-[#21231e]/10 object-cover"
                  />
                ) : (
                  <span className="text-xs text-[#77756a]">Text block</span>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setEditingSection(sec);
                    setSectionMetaText(JSON.stringify(sec.metadata || {}, null, 2));
                  }}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#3f443a] px-3 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[#21231e] hover:bg-[#3f443a] hover:text-[#f6f2ea]"
                >
                  <Pencil className="h-3 w-3" />
                  Edit Section
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : null}

      {tab === "principles" ? (
        <div className="divide-y divide-[#21231e]/10 rounded-sm border border-[#21231e]/10 bg-[#fcfaf6]">
          {initialPrinciples.map((p) => (
            <div key={p.id} className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-start">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-[0.14em] text-[#847763]">
                  #{p.number_label} · Order {p.sort_order}
                </p>
                <h3 className="font-display text-2xl text-[#21231e]">{p.title}</h3>
                <p className="max-w-3xl text-sm text-[#5c5d55]">{p.description}</p>
              </div>
              <div className="flex shrink-0 gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setEditingPrinciple({
                      id: p.id,
                      number_label: p.number_label,
                      title: p.title,
                      description: p.description,
                      sort_order: p.sort_order,
                      is_published: p.is_published,
                    })
                  }
                  className="rounded-sm border border-[#21231e]/15 p-2"
                  aria-label="Edit principle"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setDeleteConfirm({ kind: "principle", id: p.id, label: p.title })
                  }
                  className="rounded-sm border border-[#21231e]/15 p-2 text-[#7f2318]"
                  aria-label="Delete principle"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {tab === "regions" ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {initialRegions.map((r) => (
            <div
              key={r.id}
              className="flex items-center justify-between rounded-sm border border-[#21231e]/10 bg-[#fcfaf6] p-4"
            >
              <div>
                <p className="font-medium text-[#21231e]">{r.name}</p>
                <p className="text-xs text-[#66655d]">
                  {r.state_region || "India"} · Order {r.sort_order}
                </p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setEditingRegion({
                      id: r.id,
                      name: r.name,
                      state_region: r.state_region || "",
                      sort_order: r.sort_order,
                      is_published: r.is_published,
                    })
                  }
                  aria-label="Edit region"
                  className="rounded-sm border border-[#21231e]/15 p-1.5"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setDeleteConfirm({ kind: "region", id: r.id, label: r.name })
                  }
                  aria-label="Delete region"
                  className="rounded-sm border border-[#21231e]/15 p-1.5 text-[#7f2318]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {/* Edit Page Section Modal */}
      {editingSection ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <form
            onSubmit={saveSection}
            className="max-h-[90vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-sm border border-[#21231e]/15 bg-[#fcfaf6] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#21231e]/10 pb-3">
              <h2 className="font-display text-2xl text-[#21231e]">
                Edit Section: {editingSection.page_slug} / {editingSection.section_key}
              </h2>
              <button type="button" onClick={() => setEditingSection(null)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Eyebrow</label>
                <input
                  value={editingSection.eyebrow || ""}
                  onChange={(e) =>
                    setEditingSection({ ...editingSection, eyebrow: e.target.value })
                  }
                  className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Title</label>
                <input
                  value={editingSection.title || ""}
                  onChange={(e) =>
                    setEditingSection({ ...editingSection, title: e.target.value })
                  }
                  className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Subtitle / Tagline</label>
              <input
                value={editingSection.subtitle || ""}
                onChange={(e) =>
                  setEditingSection({ ...editingSection, subtitle: e.target.value })
                }
                className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Primary Body</label>
              <textarea
                rows={4}
                value={editingSection.body || ""}
                onChange={(e) =>
                  setEditingSection({ ...editingSection, body: e.target.value })
                }
                className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Secondary Body</label>
              <textarea
                rows={3}
                value={editingSection.secondary_body || ""}
                onChange={(e) =>
                  setEditingSection({ ...editingSection, secondary_body: e.target.value })
                }
                className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Pull Quote</label>
              <input
                value={editingSection.quote || ""}
                onChange={(e) =>
                  setEditingSection({ ...editingSection, quote: e.target.value })
                }
                className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
              />
            </div>

            <ImageUploader
              label="Section Image"
              folder="sections"
              value={editingSection.image_url || ""}
              storagePath={editingSection.storage_path}
              onChange={({ url, path }) =>
                setEditingSection({
                  ...editingSection,
                  image_url: url || null,
                  storage_path: path,
                })
              }
            />

            <div>
              <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Image Alt Text</label>
              <input
                value={editingSection.image_alt || ""}
                onChange={(e) =>
                  setEditingSection({ ...editingSection, image_alt: e.target.value })
                }
                className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Primary CTA Label</label>
                <input
                  value={editingSection.cta_label || ""}
                  onChange={(e) =>
                    setEditingSection({ ...editingSection, cta_label: e.target.value })
                  }
                  className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Primary CTA Link</label>
                <input
                  value={editingSection.cta_href || ""}
                  onChange={(e) =>
                    setEditingSection({ ...editingSection, cta_href: e.target.value })
                  }
                  className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Secondary CTA Label</label>
                <input
                  value={editingSection.secondary_cta_label || ""}
                  onChange={(e) =>
                    setEditingSection({
                      ...editingSection,
                      secondary_cta_label: e.target.value,
                    })
                  }
                  className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Secondary CTA Link</label>
                <input
                  value={editingSection.secondary_cta_href || ""}
                  onChange={(e) =>
                    setEditingSection({
                      ...editingSection,
                      secondary_cta_href: e.target.value,
                    })
                  }
                  className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs uppercase tracking-[0.12em]">
                Structured Metadata (JSON)
              </label>
              <textarea
                rows={5}
                value={sectionMetaText}
                onChange={(e) => setSectionMetaText(e.target.value)}
                className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 font-mono text-xs"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editingSection.is_published}
                onChange={(e) =>
                  setEditingSection({ ...editingSection, is_published: e.target.checked })
                }
              />
              Published
            </label>

            <div className="flex justify-end gap-2 border-t border-[#21231e]/10 pt-4">
              <button
                type="button"
                onClick={() => setEditingSection(null)}
                className="rounded-sm border border-[#21231e]/20 px-4 py-2 text-xs uppercase tracking-[0.14em]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-sm bg-[#3f443a] px-5 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#f6f2ea]"
              >
                {saving ? "Saving..." : "Save Section"}
              </button>
            </div>
          </form>
        </div>
      ) : null}

      {/* Edit Principle Modal */}
      {editingPrinciple ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <form
            onSubmit={savePrinciple}
            className="w-full max-w-lg space-y-4 rounded-sm border border-[#21231e]/15 bg-[#fcfaf6] p-6 shadow-2xl"
          >
            <h2 className="font-display text-2xl text-[#21231e]">
              {editingPrinciple.id ? "Edit Principle" : "New Principle"}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                required
                placeholder="Number (e.g. 01)"
                value={editingPrinciple.number_label}
                onChange={(e) =>
                  setEditingPrinciple({ ...editingPrinciple, number_label: e.target.value })
                }
                className="rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
              />
              <input
                type="number"
                placeholder="Order"
                value={editingPrinciple.sort_order}
                onChange={(e) =>
                  setEditingPrinciple({
                    ...editingPrinciple,
                    sort_order: Number(e.target.value),
                  })
                }
                className="rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
              />
            </div>
            <input
              required
              placeholder="Title"
              value={editingPrinciple.title}
              onChange={(e) =>
                setEditingPrinciple({ ...editingPrinciple, title: e.target.value })
              }
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
            />
            <textarea
              required
              rows={4}
              placeholder="Description"
              value={editingPrinciple.description}
              onChange={(e) =>
                setEditingPrinciple({ ...editingPrinciple, description: e.target.value })
              }
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
            />
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editingPrinciple.is_published}
                onChange={(e) =>
                  setEditingPrinciple({ ...editingPrinciple, is_published: e.target.checked })
                }
              />
              Published
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingPrinciple(null)}
                className="rounded-sm border border-[#21231e]/20 px-4 py-2 text-xs uppercase tracking-[0.14em]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-sm bg-[#3f443a] px-5 py-2 text-xs uppercase tracking-[0.14em] text-[#f6f2ea]"
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      ) : null}

      {/* Edit Region Modal */}
      {editingRegion ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <form
            onSubmit={saveRegion}
            className="w-full max-w-md space-y-4 rounded-sm border border-[#21231e]/15 bg-[#fcfaf6] p-6 shadow-2xl"
          >
            <h2 className="font-display text-2xl text-[#21231e]">
              {editingRegion.id ? "Edit Region" : "Add Service Region"}
            </h2>
            <input
              required
              placeholder="City name (e.g. Chennai)"
              value={editingRegion.name}
              onChange={(e) => setEditingRegion({ ...editingRegion, name: e.target.value })}
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
            />
            <input
              placeholder="State / Region (optional)"
              value={editingRegion.state_region}
              onChange={(e) =>
                setEditingRegion({ ...editingRegion, state_region: e.target.value })
              }
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
            />
            <input
              type="number"
              placeholder="Display order"
              value={editingRegion.sort_order}
              onChange={(e) =>
                setEditingRegion({ ...editingRegion, sort_order: Number(e.target.value) })
              }
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
            />
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editingRegion.is_published}
                onChange={(e) =>
                  setEditingRegion({ ...editingRegion, is_published: e.target.checked })
                }
              />
              Published
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingRegion(null)}
                className="rounded-sm border border-[#21231e]/20 px-4 py-2 text-xs uppercase tracking-[0.14em]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-sm bg-[#3f443a] px-5 py-2 text-xs uppercase tracking-[0.14em] text-[#f6f2ea]"
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      ) : null}

      {deleteConfirm ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="w-full max-w-md rounded-sm border border-[#21231e]/15 bg-[#fcfaf6] p-6 shadow-2xl">
            <h2 className="font-display text-2xl text-[#21231e]">Confirm Delete</h2>
            <p className="mt-2 text-sm text-[#5c5d55]">
              Delete <strong>{deleteConfirm.label}</strong> permanently?
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteConfirm(null)}
                className="rounded-sm border border-[#21231e]/20 px-4 py-2 text-xs uppercase tracking-[0.14em]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={executeDelete}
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
