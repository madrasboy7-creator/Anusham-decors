import { z } from "zod";
import {
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_UPLOAD_BYTES,
} from "@/lib/supabase/config";

export const safeUrlSchema = z
  .string()
  .trim()
  .refine(
    (val) => {
      if (!val) return true;
      if (val.startsWith("/") && !val.startsWith("//")) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        return false;
      }
    },
    { message: "Must be a relative path (starting with /) or http(s) URL." }
  );

export const slugSchema = z
  .string()
  .trim()
  .min(2, "Slug must be at least 2 characters.")
  .max(100, "Slug is too long.")
  .regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers, and hyphens only.");

export const specItemSchema = z.object({
  label: z.string().trim().min(1, "Label is required.").max(80),
  value: z.string().trim().min(1, "Value is required.").max(500),
});

export const enquirySchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Name must be 120 characters or fewer."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long.")
    .refine(
      (val) => val.replace(/\D/g, "").length >= 10,
      "Please enter a valid 10-digit phone number."
    ),
  product_service: z
    .string()
    .trim()
    .min(2, "Please select a product or service.")
    .max(160, "Product/service name is too long."),
  message: z
    .string()
    .trim()
    .min(6, "Please include a short note about your requirement.")
    .max(3000, "Message must be 3000 characters or fewer."),
  source_page: z.string().trim().max(120).optional().default("/contact"),
});

export const enquiryStatusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["new", "in_progress", "completed", "archived"]),
  admin_notes: z.string().trim().max(2000).nullable().optional(),
});

export const siteSettingsSchema = z.object({
  business_name: z.string().trim().min(2).max(120),
  associated_brand: z.string().trim().max(120).nullable().optional(),
  associated_brand_note: z.string().trim().max(400).nullable().optional(),
  established_year: z.coerce
    .number()
    .int()
    .min(1900)
    .max(2100)
    .nullable()
    .optional(),
  tagline: z.string().trim().max(240).nullable().optional(),
  contact_person: z.string().trim().max(120).nullable().optional(),
  leadership_role: z.string().trim().max(120).nullable().optional(),
  phone_display: z.string().trim().max(40).nullable().optional(),
  phone_raw: z.string().trim().max(30).nullable().optional(),
  whatsapp_number: z
    .string()
    .trim()
    .max(20)
    .refine(
      (v) => !v || /^\d{8,15}$/.test(v),
      "WhatsApp number must contain digits only (e.g. 919629444441)."
    )
    .nullable()
    .optional(),
  address: z.string().trim().max(500).nullable().optional(),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .or(z.literal(""))
    .nullable()
    .optional(),
  business_hours: z.string().trim().max(240).nullable().optional(),
  footer_description: z.string().trim().max(600).nullable().optional(),
  copyright_name: z.string().trim().max(120).nullable().optional(),
  brand_logo_url: safeUrlSchema.nullable().optional(),
  associated_brand_logo_url: safeUrlSchema.nullable().optional(),
  social_links: z
    .record(z.string().trim().max(40), safeUrlSchema)
    .optional()
    .default({}),
});

export const pageSectionSchema = z.object({
  id: z.string().uuid().optional(),
  page_slug: slugSchema,
  section_key: z
    .string()
    .trim()
    .regex(/^[a-z0-9_-]+$/, "Invalid section key."),
  eyebrow: z.string().trim().max(160).nullable().optional(),
  title: z.string().trim().max(240).nullable().optional(),
  subtitle: z.string().trim().max(400).nullable().optional(),
  body: z.string().trim().max(4000).nullable().optional(),
  secondary_body: z.string().trim().max(4000).nullable().optional(),
  quote: z.string().trim().max(600).nullable().optional(),
  image_url: safeUrlSchema.nullable().optional(),
  image_alt: z.string().trim().max(240).nullable().optional(),
  storage_path: z.string().trim().max(300).nullable().optional(),
  cta_label: z.string().trim().max(80).nullable().optional(),
  cta_href: safeUrlSchema.nullable().optional(),
  secondary_cta_label: z.string().trim().max(80).nullable().optional(),
  secondary_cta_href: safeUrlSchema.nullable().optional(),
  metadata: z.record(z.string(), z.unknown()).optional().default({}),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
  is_published: z.boolean().default(true),
});

export const principleSchema = z.object({
  id: z.string().uuid().optional(),
  number_label: z.string().trim().min(1).max(12),
  title: z.string().trim().min(2).max(120),
  description: z.string().trim().min(10).max(1200),
  sort_order: z.coerce.number().int().min(0).max(999).default(0),
  is_published: z.boolean().default(true),
});

export const serviceRegionSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(2).max(80),
  state_region: z.string().trim().max(80).nullable().optional(),
  sort_order: z.coerce.number().int().min(0).max(999).default(0),
  is_published: z.boolean().default(true),
});

export const productCategorySchema = z.object({
  id: z.string().uuid().optional(),
  slug: slugSchema,
  name: z.string().trim().min(2).max(160),
  short_name: z.string().trim().max(80).nullable().optional(),
  catalogue_page: z.coerce
    .number()
    .int()
    .refine((v) => v === 1 || v === 2, "Catalogue page must be 1 or 2."),
  description: z.string().trim().max(2000).nullable().optional(),
  specifications: z.array(specItemSchema).max(30).default([]),
  cover_image_url: safeUrlSchema.nullable().optional(),
  cover_image_alt: z.string().trim().max(240).nullable().optional(),
  storage_path: z.string().trim().max(300).nullable().optional(),
  related_service_slug: z.string().trim().max(100).nullable().optional(),
  is_featured: z.boolean().default(false),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
  is_published: z.boolean().default(true),
});

export const productItemSchema = z.object({
  id: z.string().uuid().optional(),
  category_id: z.string().uuid(),
  slug: slugSchema,
  title: z.string().trim().min(2).max(180),
  caption: z.string().trim().max(240).nullable().optional(),
  description: z.string().trim().max(2000).nullable().optional(),
  specifications: z.array(specItemSchema).max(30).default([]),
  image_url: safeUrlSchema.refine((v) => v.length > 0, "Image URL is required."),
  thumbnail_url: safeUrlSchema.nullable().optional(),
  image_alt: z.string().trim().min(2).max(240),
  storage_path: z.string().trim().max(300).nullable().optional(),
  is_partial_asset: z.boolean().optional().default(false),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
  is_published: z.boolean().default(true),
});

export const serviceSchema = z.object({
  id: z.string().uuid().optional(),
  slug: slugSchema,
  number_label: z.string().trim().min(1).max(12),
  title: z.string().trim().min(2).max(180),
  short_title: z.string().trim().max(120).nullable().optional(),
  description: z.string().trim().min(10).max(3000),
  additional_note: z.string().trim().max(2000).nullable().optional(),
  specifications: z.array(specItemSchema).max(30).default([]),
  image_url: safeUrlSchema.nullable().optional(),
  image_alt: z.string().trim().max(240).nullable().optional(),
  storage_path: z.string().trim().max(300).nullable().optional(),
  related_category_slug: z.string().trim().max(100).nullable().optional(),
  related_catalogue_page: z.coerce
    .number()
    .int()
    .refine((v) => v === 1 || v === 2)
    .nullable()
    .optional(),
  enquiry_product_name: z.string().trim().max(160).nullable().optional(),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
  is_published: z.boolean().default(true),
});

export const galleryItemSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(2).max(180),
  caption: z.string().trim().max(240).nullable().optional(),
  description: z.string().trim().max(1000).nullable().optional(),
  category: z.string().trim().min(2).max(80).default("Project Installation"),
  collection: z.enum(["project_gallery", "about_archive"]).default("project_gallery"),
  image_url: safeUrlSchema.refine((v) => v.length > 0, "Image URL is required."),
  image_alt: z.string().trim().min(2).max(240),
  storage_path: z.string().trim().max(300).nullable().optional(),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
  is_published: z.boolean().default(true),
});

export const clientLogoSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(2).max(140),
  logo_url: safeUrlSchema.refine((v) => v.length > 0, "Logo image URL is required."),
  alt_text: z.string().trim().min(2).max(180),
  storage_path: z.string().trim().max(300).nullable().optional(),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
  is_published: z.boolean().default(true),
});

export const seoMetadataSchema = z.object({
  id: z.string().uuid().optional(),
  page_path: z
    .string()
    .trim()
    .regex(/^\/[a-z0-9/_-]*$/, "Page path must start with / (e.g. /about)."),
  title: z.string().trim().min(2).max(160),
  description: z.string().trim().min(10).max(400),
  og_title: z.string().trim().max(160).nullable().optional(),
  og_description: z.string().trim().max(400).nullable().optional(),
  og_image_url: safeUrlSchema.nullable().optional(),
  canonical_path: safeUrlSchema.nullable().optional(),
  robots_index: z.boolean().default(true),
});

export function validateImageUpload(file: {
  type: string;
  size: number;
  name: string;
}): string | null {
  if (
    !ALLOWED_IMAGE_MIME_TYPES.includes(
      file.type as (typeof ALLOWED_IMAGE_MIME_TYPES)[number]
    )
  ) {
    return "Only JPG, PNG, WebP, or AVIF images are allowed.";
  }
  if (file.size <= 0) {
    return "The selected file is empty.";
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return "File size must be 5 MB or smaller.";
  }
  return null;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);
}
