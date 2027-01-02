import fs from "node:fs";
import path from "node:path";
import {
  CLIENT_LOGOS_SEED,
  GALLERY_ITEMS_SEED,
  PAGE_SECTIONS_SEED,
  PRINCIPLES_SEED,
  PRODUCT_CATEGORIES_SEED,
  SEO_METADATA_SEED,
  SERVICE_REGIONS_SEED,
  SERVICES_SEED,
  SITE_SETTINGS_SEED,
} from "../src/lib/seed/anusham-content";

function sqlStr(val: string | null | undefined): string {
  if (val === null || val === undefined) return "NULL";
  return `'${val.replace(/'/g, "''")}'`;
}

function sqlJson(val: unknown): string {
  return `${sqlStr(JSON.stringify(val))}::jsonb`;
}

function sqlBool(val: boolean): string {
  return val ? "true" : "false";
}

function sqlInt(val: number | null | undefined): string {
  if (val === null || val === undefined) return "NULL";
  return String(Math.trunc(val));
}

const lines: string[] = [
  "-- ==========================================================================",
  "-- Anusham Decors — Idempotent Seed Script",
  "-- Generated from src/lib/seed/anusham-content.ts",
  "-- ==========================================================================",
  "",
  "BEGIN;",
  "",
  "-- 1. Site Settings",
  `INSERT INTO public.site_settings (`,
  `  singleton_key, business_name, associated_brand, associated_brand_note,`,
  `  established_year, tagline, contact_person, leadership_role,`,
  `  phone_display, phone_raw, whatsapp_number, address, email, business_hours,`,
  `  footer_description, copyright_name, brand_logo_url, associated_brand_logo_url, social_links`,
  `) VALUES (`,
  `  ${sqlStr(SITE_SETTINGS_SEED.singleton_key)}, ${sqlStr(SITE_SETTINGS_SEED.business_name)}, ${sqlStr(SITE_SETTINGS_SEED.associated_brand)}, ${sqlStr(SITE_SETTINGS_SEED.associated_brand_note)},`,
  `  ${sqlInt(SITE_SETTINGS_SEED.established_year)}, ${sqlStr(SITE_SETTINGS_SEED.tagline)}, ${sqlStr(SITE_SETTINGS_SEED.contact_person)}, ${sqlStr(SITE_SETTINGS_SEED.leadership_role)},`,
  `  ${sqlStr(SITE_SETTINGS_SEED.phone_display)}, ${sqlStr(SITE_SETTINGS_SEED.phone_raw)}, ${sqlStr(SITE_SETTINGS_SEED.whatsapp_number)}, ${sqlStr(SITE_SETTINGS_SEED.address)}, ${sqlStr(SITE_SETTINGS_SEED.email)}, ${sqlStr(SITE_SETTINGS_SEED.business_hours)},`,
  `  ${sqlStr(SITE_SETTINGS_SEED.footer_description)}, ${sqlStr(SITE_SETTINGS_SEED.copyright_name)}, ${sqlStr(SITE_SETTINGS_SEED.brand_logo_url)}, ${sqlStr(SITE_SETTINGS_SEED.associated_brand_logo_url)}, ${sqlJson(SITE_SETTINGS_SEED.social_links)}`,
  `)`,
  `ON CONFLICT (singleton_key) DO UPDATE SET`,
  `  business_name = EXCLUDED.business_name,`,
  `  associated_brand = EXCLUDED.associated_brand,`,
  `  associated_brand_note = EXCLUDED.associated_brand_note,`,
  `  established_year = EXCLUDED.established_year,`,
  `  tagline = EXCLUDED.tagline,`,
  `  contact_person = EXCLUDED.contact_person,`,
  `  leadership_role = EXCLUDED.leadership_role,`,
  `  phone_display = EXCLUDED.phone_display,`,
  `  phone_raw = EXCLUDED.phone_raw,`,
  `  whatsapp_number = EXCLUDED.whatsapp_number,`,
  `  footer_description = EXCLUDED.footer_description,`,
  `  copyright_name = EXCLUDED.copyright_name,`,
  `  brand_logo_url = EXCLUDED.brand_logo_url,`,
  `  associated_brand_logo_url = EXCLUDED.associated_brand_logo_url;`,
  "",
  "-- 2. Page Sections",
];

for (const s of PAGE_SECTIONS_SEED) {
  lines.push(
    `INSERT INTO public.page_sections (page_slug, section_key, eyebrow, title, subtitle, body, secondary_body, quote, image_url, image_alt, cta_label, cta_href, secondary_cta_label, secondary_cta_href, metadata, sort_order, is_published) VALUES (${sqlStr(s.page_slug)}, ${sqlStr(s.section_key)}, ${sqlStr(s.eyebrow)}, ${sqlStr(s.title)}, ${sqlStr(s.subtitle)}, ${sqlStr(s.body)}, ${sqlStr(s.secondary_body)}, ${sqlStr(s.quote)}, ${sqlStr(s.image_url)}, ${sqlStr(s.image_alt)}, ${sqlStr(s.cta_label)}, ${sqlStr(s.cta_href)}, ${sqlStr(s.secondary_cta_label)}, ${sqlStr(s.secondary_cta_href)}, ${sqlJson(s.metadata)}, ${sqlInt(s.sort_order)}, ${sqlBool(s.is_published)}) ON CONFLICT (page_slug, section_key) DO NOTHING;`
  );
}

lines.push("", "-- 3. Five Guiding Principles");
for (const p of PRINCIPLES_SEED) {
  lines.push(
    `INSERT INTO public.principles (number_label, title, description, sort_order, is_published) VALUES (${sqlStr(p.number_label)}, ${sqlStr(p.title)}, ${sqlStr(p.description)}, ${sqlInt(p.sort_order)}, true) ON CONFLICT (title) DO NOTHING;`
  );
}

lines.push("", "-- 4. Service Regions");
for (const r of SERVICE_REGIONS_SEED) {
  lines.push(
    `INSERT INTO public.service_regions (name, state_region, sort_order, is_published) VALUES (${sqlStr(r.name)}, ${sqlStr(r.state_region)}, ${sqlInt(r.sort_order)}, true) ON CONFLICT (name) DO NOTHING;`
  );
}

lines.push("", "-- 5. Client Logos");
for (const c of CLIENT_LOGOS_SEED) {
  lines.push(
    `INSERT INTO public.client_logos (name, logo_url, alt_text, sort_order, is_published) VALUES (${sqlStr(c.name)}, ${sqlStr(c.logo_url)}, ${sqlStr(c.alt_text)}, ${sqlInt(c.sort_order)}, true) ON CONFLICT (name) DO NOTHING;`
  );
}

lines.push("", "-- 6. Product Categories & Products");
for (const cat of PRODUCT_CATEGORIES_SEED) {
  lines.push(
    `INSERT INTO public.product_categories (slug, name, short_name, catalogue_page, description, specifications, cover_image_url, cover_image_alt, related_service_slug, is_featured, sort_order, is_published) VALUES (${sqlStr(cat.slug)}, ${sqlStr(cat.name)}, ${sqlStr(cat.short_name)}, ${sqlInt(cat.catalogue_page)}, ${sqlStr(cat.description)}, ${sqlJson(cat.specifications)}, ${sqlStr(cat.cover_image_url)}, ${sqlStr(cat.cover_image_alt)}, ${sqlStr(cat.related_service_slug)}, ${sqlBool(cat.is_featured)}, ${sqlInt(cat.sort_order)}, true) ON CONFLICT (slug) DO NOTHING;`
  );
  for (const item of cat.items) {
    lines.push(
      `INSERT INTO public.products (category_id, slug, title, caption, description, specifications, image_url, thumbnail_url, image_alt, is_partial_asset, sort_order, is_published) SELECT id, ${sqlStr(item.slug)}, ${sqlStr(item.title)}, ${sqlStr(item.caption)}, ${sqlStr(cat.description)}, ${sqlJson(cat.specifications)}, ${sqlStr(item.image_url)}, ${sqlStr(item.thumbnail_url)}, ${sqlStr(item.image_alt)}, ${sqlBool(Boolean(item.is_partial_asset))}, ${sqlInt(item.sort_order)}, true FROM public.product_categories WHERE slug = ${sqlStr(cat.slug)} ON CONFLICT (slug) DO NOTHING;`
    );
  }
}

lines.push("", "-- 7. Services (All 18 Offerings)");
for (const svc of SERVICES_SEED) {
  lines.push(
    `INSERT INTO public.services (slug, number_label, title, short_title, description, additional_note, specifications, image_url, image_alt, related_category_slug, related_catalogue_page, enquiry_product_name, sort_order, is_published) VALUES (${sqlStr(svc.slug)}, ${sqlStr(svc.number_label)}, ${sqlStr(svc.title)}, ${sqlStr(svc.short_title)}, ${sqlStr(svc.description)}, ${sqlStr(svc.additional_note)}, ${sqlJson(svc.specifications)}, ${sqlStr(svc.image_url)}, ${sqlStr(svc.image_alt)}, ${sqlStr(svc.related_category_slug)}, ${sqlInt(svc.related_catalogue_page)}, ${sqlStr(svc.enquiry_product_name)}, ${sqlInt(svc.sort_order)}, true) ON CONFLICT (slug) DO NOTHING;`
  );
}

lines.push("", "-- 8. Gallery Items");
for (const g of GALLERY_ITEMS_SEED) {
  lines.push(
    `INSERT INTO public.gallery_items (title, caption, description, category, collection, image_url, image_alt, sort_order, is_published) VALUES (${sqlStr(g.title)}, ${sqlStr(g.caption)}, ${sqlStr(g.description)}, ${sqlStr(g.category)}, ${sqlStr(g.collection)}, ${sqlStr(g.image_url)}, ${sqlStr(g.image_alt)}, ${sqlInt(g.sort_order)}, ${sqlBool(g.is_published)}) ON CONFLICT (collection, image_url) DO NOTHING;`
  );
}

lines.push("", "-- 9. SEO Metadata");
for (const m of SEO_METADATA_SEED) {
  lines.push(
    `INSERT INTO public.seo_metadata (page_path, title, description, og_title, og_description, og_image_url, canonical_path, robots_index) VALUES (${sqlStr(m.page_path)}, ${sqlStr(m.title)}, ${sqlStr(m.description)}, ${sqlStr(m.og_title)}, ${sqlStr(m.og_description)}, ${sqlStr(m.og_image_url)}, ${sqlStr(m.canonical_path)}, ${sqlBool(m.robots_index)}) ON CONFLICT (page_path) DO NOTHING;`
  );
}

lines.push("", "COMMIT;", "");

const outPath = path.resolve(process.cwd(), "supabase", "seed.sql");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, lines.join("\n"), "utf8");
console.log(`Generated ${outPath} (${lines.length} lines)`);
