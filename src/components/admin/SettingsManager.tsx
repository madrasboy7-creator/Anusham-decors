"use client";

import { Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { updateSiteSettingsAction } from "@/app/actions/admin";
import type { SiteSettings } from "@/lib/types";
import { ImageUploader } from "./ImageUploader";
import { ToastBanner } from "./ToastBanner";

export function SettingsManager({
  initialSettings,
}: {
  initialSettings: SiteSettings;
}) {
  const router = useRouter();
  const [form, setForm] = useState({
    business_name: initialSettings.business_name,
    associated_brand: initialSettings.associated_brand || "",
    associated_brand_note: initialSettings.associated_brand_note || "",
    established_year: initialSettings.established_year
      ? String(initialSettings.established_year)
      : "",
    tagline: initialSettings.tagline || "",
    contact_person: initialSettings.contact_person || "",
    leadership_role: initialSettings.leadership_role || "",
    phone_display: initialSettings.phone_display || "",
    phone_raw: initialSettings.phone_raw || "",
    whatsapp_number: initialSettings.whatsapp_number || "",
    address: initialSettings.address || "",
    email: initialSettings.email || "",
    business_hours: initialSettings.business_hours || "",
    footer_description: initialSettings.footer_description || "",
    copyright_name: initialSettings.copyright_name || "",
    brand_logo_url: initialSettings.brand_logo_url || "",
    associated_brand_logo_url: initialSettings.associated_brand_logo_url || "",
  });

  const [socials, setSocials] = useState<{ key: string; value: string }[]>(
    Object.entries(initialSettings.social_links || {}).map(([key, value]) => ({
      key,
      value,
    }))
  );
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatus(null);

    const socialMap: Record<string, string> = {};
    for (const s of socials) {
      if (s.key.trim() && s.value.trim()) {
        socialMap[s.key.trim()] = s.value.trim();
      }
    }

    const res = await updateSiteSettingsAction({
      ...form,
      established_year: form.established_year ? Number(form.established_year) : null,
      associated_brand: form.associated_brand || null,
      associated_brand_note: form.associated_brand_note || null,
      tagline: form.tagline || null,
      contact_person: form.contact_person || null,
      leadership_role: form.leadership_role || null,
      phone_display: form.phone_display || null,
      phone_raw: form.phone_raw || null,
      whatsapp_number: form.whatsapp_number || null,
      address: form.address || null,
      email: form.email || null,
      business_hours: form.business_hours || null,
      footer_description: form.footer_description || null,
      copyright_name: form.copyright_name || null,
      brand_logo_url: form.brand_logo_url || null,
      associated_brand_logo_url: form.associated_brand_logo_url || null,
      social_links: socialMap,
    });

    setSaving(false);
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Failed to save settings." });
      return;
    }

    setStatus({
      type: "success",
      message: "Site settings saved and live header, footer & contact pages refreshed.",
    });
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#847763]">
            Global Configuration
          </p>
          <h1 className="mt-1 font-display text-4xl font-normal text-[#21231e]">
            Site Settings
          </h1>
          <p className="mt-1 text-sm text-[#66655d]">
            Optional fields (email, address, hours, social links) remain blank until entered.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="rounded-sm bg-[#3f443a] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[#f6f2ea] hover:bg-[#262922] disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>

      <ToastBanner status={status} onDismiss={() => setStatus(null)} />

      <div className="space-y-6 rounded-sm border border-[#21231e]/10 bg-[#fcfaf6] p-6 md:p-8">
        <h2 className="font-display text-2xl text-[#21231e]">Business Identity</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Business Name *</label>
            <input
              required
              value={form.business_name}
              onChange={(e) => setForm({ ...form, business_name: e.target.value })}
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Established Year</label>
            <input
              type="number"
              value={form.established_year}
              onChange={(e) => setForm({ ...form, established_year: e.target.value })}
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Tagline</label>
            <input
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Copyright Name</label>
            <input
              value={form.copyright_name}
              onChange={(e) => setForm({ ...form, copyright_name: e.target.value })}
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Associated Brand</label>
            <input
              value={form.associated_brand}
              onChange={(e) => setForm({ ...form, associated_brand: e.target.value })}
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Associated Brand Note</label>
            <input
              value={form.associated_brand_note}
              onChange={(e) => setForm({ ...form, associated_brand_note: e.target.value })}
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <ImageUploader
            label="Primary Brand Logo"
            folder="brand"
            value={form.brand_logo_url}
            onChange={({ url }) => setForm({ ...form, brand_logo_url: url })}
          />
          <ImageUploader
            label="Associated Brand Logo"
            folder="brand"
            value={form.associated_brand_logo_url}
            onChange={({ url }) => setForm({ ...form, associated_brand_logo_url: url })}
          />
        </div>
      </div>

      <div className="space-y-6 rounded-sm border border-[#21231e]/10 bg-[#fcfaf6] p-6 md:p-8">
        <h2 className="font-display text-2xl text-[#21231e]">Contact Details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Contact Person</label>
            <input
              value={form.contact_person}
              onChange={(e) => setForm({ ...form, contact_person: e.target.value })}
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Leadership Role</label>
            <input
              value={form.leadership_role}
              onChange={(e) => setForm({ ...form, leadership_role: e.target.value })}
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Phone (Display)</label>
            <input
              value={form.phone_display}
              onChange={(e) => setForm({ ...form, phone_display: e.target.value })}
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Phone (tel: Raw)</label>
            <input
              value={form.phone_raw}
              onChange={(e) => setForm({ ...form, phone_raw: e.target.value })}
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.12em]">WhatsApp Number (digits only)</label>
            <input
              value={form.whatsapp_number}
              onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })}
              placeholder="919629444441"
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Email (Optional)</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Leave empty if unused"
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Business Hours (Optional)</label>
            <input
              value={form.business_hours}
              onChange={(e) => setForm({ ...form, business_hours: e.target.value })}
              placeholder="Leave empty if unused"
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Address (Optional)</label>
          <textarea
            rows={2}
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            placeholder="Leave empty until verified address is provided"
            className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Footer Description</label>
          <textarea
            rows={3}
            value={form.footer_description}
            onChange={(e) => setForm({ ...form, footer_description: e.target.value })}
            className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="space-y-4 rounded-sm border border-[#21231e]/10 bg-[#fcfaf6] p-6 md:p-8">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl text-[#21231e]">Social Links (Optional)</h2>
          <button
            type="button"
            onClick={() => setSocials((prev) => [...prev, { key: "", value: "" }])}
            className="inline-flex items-center gap-1 rounded-sm border border-[#21231e]/20 bg-white px-3 py-1.5 text-xs uppercase tracking-[0.12em]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Link
          </button>
        </div>

        {socials.length === 0 ? (
          <p className="text-xs text-[#77756a]">
            No social accounts configured yet. Add only real verified links.
          </p>
        ) : (
          <div className="space-y-2">
            {socials.map((s, idx) => (
              <div key={idx} className="grid gap-2 sm:grid-cols-[180px_1fr_auto]">
                <input
                  placeholder="Platform (e.g. Instagram)"
                  value={s.key}
                  onChange={(e) => {
                    const next = [...socials];
                    next[idx] = { ...next[idx], key: e.target.value };
                    setSocials(next);
                  }}
                  className="rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
                />
                <input
                  placeholder="https://..."
                  value={s.value}
                  onChange={(e) => {
                    const next = [...socials];
                    next[idx] = { ...next[idx], value: e.target.value };
                    setSocials(next);
                  }}
                  className="rounded-sm border border-[#21231e]/18 bg-white px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  aria-label="Remove social link"
                  onClick={() => setSocials(socials.filter((_, i) => i !== idx))}
                  className="rounded-sm border border-[#21231e]/18 px-3 py-2 text-[#7f2318]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </form>
  );
}
