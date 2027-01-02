"use client";

import {
  Download,
  Eye,
  MessageCircle,
  Phone,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  deleteEnquiryAction,
  updateEnquiryStatusAction,
} from "@/app/actions/admin";
import type { EnquiryRecord, EnquiryStatus } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ToastBanner } from "./ToastBanner";

const STATUS_OPTIONS: { value: EnquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "archived", label: "Archived" },
];

const STATUS_STYLES: Record<EnquiryStatus, string> = {
  new: "bg-[#3f443a] text-[#f6f2ea]",
  in_progress: "bg-[#dfd5c5] text-[#21231e]",
  completed: "bg-[#dde6d6] text-[#24321e]",
  archived: "bg-[#e7e5df] text-[#66655d]",
};

export function EnquiriesManager({
  initialEnquiries,
  whatsappNumber,
}: {
  initialEnquiries: EnquiryRecord[];
  whatsappNumber: string;
}) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selected, setSelected] = useState<EnquiryRecord | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [statusDraft, setStatusDraft] = useState<EnquiryStatus>("new");
  const [deleteTarget, setDeleteTarget] = useState<EnquiryRecord | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return initialEnquiries.filter((e) => {
      if (statusFilter !== "all" && e.status !== statusFilter) return false;
      if (!q) return true;
      return (
        e.full_name.toLowerCase().includes(q) ||
        e.phone.toLowerCase().includes(q) ||
        e.product_service.toLowerCase().includes(q) ||
        e.message.toLowerCase().includes(q)
      );
    });
  }, [initialEnquiries, search, statusFilter]);

  async function saveUpdate(id: string, nextStatus: EnquiryStatus, notes?: string | null) {
    setSaving(true);
    const res = await updateEnquiryStatusAction({
      id,
      status: nextStatus,
      admin_notes: notes,
    });
    setSaving(false);
    if (!res.ok) {
      setToast({ type: "error", message: res.error || "Update failed." });
      return;
    }
    setToast({ type: "success", message: "Enquiry updated." });
    setSelected(null);
    router.refresh();
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setSaving(true);
    const res = await deleteEnquiryAction(deleteTarget.id);
    setSaving(false);
    setDeleteTarget(null);
    if (!res.ok) {
      setToast({ type: "error", message: res.error || "Delete failed." });
      return;
    }
    setToast({ type: "success", message: "Enquiry deleted." });
    router.refresh();
  }

  const exportUrl =
    statusFilter === "all"
      ? "/api/admin/enquiries/export"
      : `/api/admin/enquiries/export?status=${encodeURIComponent(statusFilter)}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#847763]">
            Private Customer Leads
          </p>
          <h1 className="mt-1 font-display text-4xl font-normal text-[#21231e]">
            Enquiries ({initialEnquiries.length})
          </h1>
        </div>

        <a
          href={exportUrl}
          className="inline-flex items-center gap-2 rounded-sm border border-[#3f443a] bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#21231e] hover:bg-[#3f443a] hover:text-[#f6f2ea]"
        >
          <Download className="h-3.5 w-3.5" />
          Export CSV
        </a>
      </div>

      <ToastBanner status={toast} onDismiss={() => setToast(null)} />

      {/* Search & Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77756a]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, phone, product or message..."
            className="w-full rounded-sm border border-[#21231e]/16 bg-white py-2.5 pl-9 pr-3 text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter enquiries by status"
          className="rounded-sm border border-[#21231e]/16 bg-white px-3.5 py-2.5 text-sm"
        >
          <option value="all">All Statuses</option>
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-sm border border-[#21231e]/10 bg-[#fcfaf6] p-12 text-center text-sm text-[#66655d]">
          No matching enquiries found.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-sm border border-[#21231e]/10 bg-[#fcfaf6]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#21231e]/10 bg-[#f6f2ea] text-[0.68rem] uppercase tracking-[0.15em] text-[#66655d]">
              <tr>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Product / Service</th>
                <th className="px-4 py-3">Message</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#21231e]/8">
              {filtered.map((enq) => (
                <tr key={enq.id} className="hover:bg-[#f6f2ea]/50">
                  <td className="px-4 py-3 font-medium text-[#21231e]">
                    {enq.full_name}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-[#5c5d55]">
                    {enq.phone}
                  </td>
                  <td className="px-4 py-3">{enq.product_service}</td>
                  <td className="max-w-xs truncate px-4 py-3 text-xs text-[#66655d]">
                    {enq.message}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-sm px-2.5 py-0.5 text-[0.68rem] font-medium uppercase tracking-[0.1em] ${
                        STATUS_STYLES[enq.status]
                      }`}
                    >
                      {enq.status.replace("_", " ")}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-[#66655d]">
                    {new Date(enq.created_at).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setSelected(enq);
                          setStatusDraft(enq.status);
                          setNoteDraft(enq.admin_notes || "");
                        }}
                        aria-label="View enquiry"
                        className="rounded-sm border border-[#21231e]/15 p-1.5 text-[#21231e]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(enq)}
                        aria-label="Delete enquiry"
                        className="rounded-sm border border-[#21231e]/15 p-1.5 text-[#7f2318]"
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
      )}

      {/* Detail & Status Modal */}
      {selected ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="max-h-[90vh] w-full max-w-xl space-y-5 overflow-y-auto rounded-sm border border-[#21231e]/15 bg-[#fcfaf6] p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#21231e]/10 pb-3">
              <div>
                <h2 className="font-display text-3xl text-[#21231e]">
                  {selected.full_name}
                </h2>
                <p className="text-xs text-[#66655d]">
                  {selected.phone} · Submitted{" "}
                  {new Date(selected.created_at).toLocaleString("en-IN")}
                </p>
              </div>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.16em] text-[#77756a]">
                  Product / Service
                </p>
                <p className="font-medium text-[#21231e]">{selected.product_service}</p>
              </div>
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.16em] text-[#77756a]">
                  Message
                </p>
                <p className="mt-1 whitespace-pre-line rounded-sm border border-[#21231e]/10 bg-white p-3 leading-relaxed text-[#353730]">
                  {selected.message}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={`tel:${selected.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#3f443a] px-3.5 py-2 text-xs uppercase tracking-[0.12em]"
              >
                <Phone className="h-3.5 w-3.5" />
                Call Customer
              </a>
              <a
                href={buildWhatsAppUrl(
                  selected.phone.replace(/\D/g, "").length >= 10
                    ? selected.phone.replace(/\D/g, "").length === 10
                      ? `91${selected.phone.replace(/\D/g, "")}`
                      : selected.phone.replace(/\D/g, "")
                    : whatsappNumber,
                  `Hello ${selected.full_name}, thank you for contacting Anusham Decors regarding ${selected.product_service}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm bg-[#3f443a] px-3.5 py-2 text-xs uppercase tracking-[0.12em] text-[#f6f2ea]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Reply on WhatsApp
              </a>
            </div>

            <div className="space-y-3 border-t border-[#21231e]/10 pt-4">
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">
                  Enquiry Status
                </label>
                <select
                  value={statusDraft}
                  onChange={(e) => setStatusDraft(e.target.value as EnquiryStatus)}
                  className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">
                  Internal Admin Notes
                </label>
                <textarea
                  rows={3}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Private notes visible only to administrators..."
                  className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-[#21231e]/10 pt-4">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-sm border border-[#21231e]/20 px-4 py-2 text-xs uppercase tracking-[0.14em]"
              >
                Close
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => saveUpdate(selected.id, statusDraft, noteDraft)}
                className="rounded-sm bg-[#3f443a] px-5 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#f6f2ea]"
              >
                {saving ? "Saving..." : "Save Status"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {deleteTarget ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="w-full max-w-md rounded-sm border border-[#21231e]/15 bg-[#fcfaf6] p-6 shadow-2xl">
            <h2 className="font-display text-2xl text-[#21231e]">Confirm Delete</h2>
            <p className="mt-2 text-sm text-[#5c5d55]">
              Delete the enquiry from <strong>{deleteTarget.full_name}</strong> permanently?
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
                Delete
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
