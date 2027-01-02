"use server";

import { revalidatePath } from "next/cache";
import { assertAdminAction } from "@/lib/auth";
import { revalidatePublicSite } from "@/lib/revalidation";
import { MEDIA_BUCKET } from "@/lib/supabase/config";
import {
  clientLogoSchema,
  enquiryStatusSchema,
  galleryItemSchema,
  pageSectionSchema,
  principleSchema,
  productCategorySchema,
  productItemSchema,
  seoMetadataSchema,
  serviceRegionSchema,
  serviceSchema,
  siteSettingsSchema,
} from "@/lib/validation";

export interface ActionResponse<T = undefined> {
  ok: boolean;
  error?: string;
  data?: T;
}

function handleActionError(err: unknown, context: string): ActionResponse<never> {
  console.error(`[admin:${context}]`, err);
  if (err instanceof Error) {
    return { ok: false, error: err.message };
  }
  return { ok: false, error: "An unexpected error occurred." };
}

function parseFirstError(error: { issues: { message: string; path: PropertyKey[] }[] }): string {
  const first = error.issues[0];
  if (!first) return "Invalid input.";
  const field = first.path.length ? `${first.path.join(".")}: ` : "";
  return `${field}${first.message}`;
}

async function cleanupStoragePath(
  supabase: Awaited<ReturnType<typeof assertAdminAction>>["supabase"],
  storagePath: string | null | undefined
) {
  if (!storagePath || !storagePath.trim()) return;
  const { error } = await supabase.storage
    .from(MEDIA_BUCKET)
    .remove([storagePath]);
  if (error) {
    console.warn("[storage:cleanup]", storagePath, error.message);
  }
}

function revalidateAdminAndPublic() {
  revalidatePublicSite();
  revalidatePath("/admin", "layout");
}

// ==========================================================================
// Site Settings
// ==========================================================================
export async function updateSiteSettingsAction(input: unknown): Promise<ActionResponse> {
  try {
    const { supabase } = await assertAdminAction();
    const parsed = siteSettingsSchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: parseFirstError(parsed.error) };

    const cleanEmail = parsed.data.email?.trim() || null;
    const { error } = await supabase
      .from("site_settings")
      .update({
        ...parsed.data,
        email: cleanEmail,
        address: parsed.data.address?.trim() || null,
        business_hours: parsed.data.business_hours?.trim() || null,
      })
      .eq("singleton_key", "default");

    if (error) return { ok: false, error: error.message };
    revalidateAdminAndPublic();
    return { ok: true };
  } catch (err) {
    return handleActionError(err, "updateSiteSettings");
  }
}

// ==========================================================================
// Page Sections
// ==========================================================================
export async function upsertPageSectionAction(input: unknown): Promise<ActionResponse<{ id: string }>> {
  try {
    const { supabase } = await assertAdminAction();
    const parsed = pageSectionSchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: parseFirstError(parsed.error) };

    const { id, ...fields } = parsed.data;
    if (id) {
      const { data: existing } = await supabase
        .from("page_sections")
        .select("storage_path")
        .eq("id", id)
        .maybeSingle();

      const { error } = await supabase
        .from("page_sections")
        .update(fields)
        .eq("id", id);
      if (error) return { ok: false, error: error.message };

      if (existing?.storage_path && existing.storage_path !== fields.storage_path) {
        await cleanupStoragePath(supabase, existing.storage_path);
      }

      revalidateAdminAndPublic();
      return { ok: true, data: { id } };
    }

    const { data, error } = await supabase
      .from("page_sections")
      .insert(fields)
      .select("id")
      .single();
    if (error) return { ok: false, error: error.message };

    revalidateAdminAndPublic();
    return { ok: true, data: { id: data.id } };
  } catch (err) {
    return handleActionError(err, "upsertPageSection");
  }
}

// ==========================================================================
// Principles
// ==========================================================================
export async function upsertPrincipleAction(input: unknown): Promise<ActionResponse<{ id: string }>> {
  try {
    const { supabase } = await assertAdminAction();
    const parsed = principleSchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: parseFirstError(parsed.error) };

    const { id, ...fields } = parsed.data;
    if (id) {
      const { error } = await supabase.from("principles").update(fields).eq("id", id);
      if (error) return { ok: false, error: error.message };
      revalidateAdminAndPublic();
      return { ok: true, data: { id } };
    }

    const { data, error } = await supabase
      .from("principles")
      .insert(fields)
      .select("id")
      .single();
    if (error) return { ok: false, error: error.message };
    revalidateAdminAndPublic();
    return { ok: true, data: { id: data.id } };
  } catch (err) {
    return handleActionError(err, "upsertPrinciple");
  }
}

export async function deletePrincipleAction(id: string): Promise<ActionResponse> {
  try {
    const { supabase } = await assertAdminAction();
    const { error } = await supabase.from("principles").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidateAdminAndPublic();
    return { ok: true };
  } catch (err) {
    return handleActionError(err, "deletePrinciple");
  }
}

// ==========================================================================
// Service Regions
// ==========================================================================
export async function upsertServiceRegionAction(input: unknown): Promise<ActionResponse<{ id: string }>> {
  try {
    const { supabase } = await assertAdminAction();
    const parsed = serviceRegionSchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: parseFirstError(parsed.error) };

    const { id, ...fields } = parsed.data;
    if (id) {
      const { error } = await supabase.from("service_regions").update(fields).eq("id", id);
      if (error) return { ok: false, error: error.message };
      revalidateAdminAndPublic();
      return { ok: true, data: { id } };
    }

    const { data, error } = await supabase
      .from("service_regions")
      .insert(fields)
      .select("id")
      .single();
    if (error) return { ok: false, error: error.message };
    revalidateAdminAndPublic();
    return { ok: true, data: { id: data.id } };
  } catch (err) {
    return handleActionError(err, "upsertServiceRegion");
  }
}

export async function deleteServiceRegionAction(id: string): Promise<ActionResponse> {
  try {
    const { supabase } = await assertAdminAction();
    const { error } = await supabase.from("service_regions").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidateAdminAndPublic();
    return { ok: true };
  } catch (err) {
    return handleActionError(err, "deleteServiceRegion");
  }
}

// ==========================================================================
// Product Categories
// ==========================================================================
export async function upsertProductCategoryAction(
  input: unknown
): Promise<ActionResponse<{ id: string }>> {
  try {
    const { supabase } = await assertAdminAction();
    const parsed = productCategorySchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: parseFirstError(parsed.error) };

    const { id, ...fields } = parsed.data;
    if (id) {
      const { data: existing } = await supabase
        .from("product_categories")
        .select("storage_path")
        .eq("id", id)
        .maybeSingle();

      const { error } = await supabase
        .from("product_categories")
        .update(fields)
        .eq("id", id);
      if (error) return { ok: false, error: error.message };

      if (existing?.storage_path && existing.storage_path !== fields.storage_path) {
        await cleanupStoragePath(supabase, existing.storage_path);
      }

      revalidateAdminAndPublic();
      return { ok: true, data: { id } };
    }

    const { data, error } = await supabase
      .from("product_categories")
      .insert(fields)
      .select("id")
      .single();
    if (error) return { ok: false, error: error.message };
    revalidateAdminAndPublic();
    return { ok: true, data: { id: data.id } };
  } catch (err) {
    return handleActionError(err, "upsertProductCategory");
  }
}

export async function deleteProductCategoryAction(id: string): Promise<ActionResponse> {
  try {
    const { supabase } = await assertAdminAction();
    const [{ data: existingCat }, { data: childItems }] = await Promise.all([
      supabase.from("product_categories").select("storage_path").eq("id", id).maybeSingle(),
      supabase.from("products").select("storage_path").eq("category_id", id),
    ]);

    const { error } = await supabase.from("product_categories").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };

    await cleanupStoragePath(supabase, existingCat?.storage_path);
    for (const child of childItems || []) {
      await cleanupStoragePath(supabase, child.storage_path);
    }

    revalidateAdminAndPublic();
    return { ok: true };
  } catch (err) {
    return handleActionError(err, "deleteProductCategory");
  }
}

// ==========================================================================
// Products (Individual Designs / Photos)
// ==========================================================================
export async function upsertProductItemAction(
  input: unknown
): Promise<ActionResponse<{ id: string }>> {
  try {
    const { supabase } = await assertAdminAction();
    const parsed = productItemSchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: parseFirstError(parsed.error) };

    const { id, ...fields } = parsed.data;
    const payload = {
      ...fields,
      thumbnail_url: fields.thumbnail_url || fields.image_url,
    };

    if (id) {
      const { data: existing } = await supabase
        .from("products")
        .select("storage_path")
        .eq("id", id)
        .maybeSingle();

      const { error } = await supabase.from("products").update(payload).eq("id", id);
      if (error) return { ok: false, error: error.message };

      if (existing?.storage_path && existing.storage_path !== payload.storage_path) {
        await cleanupStoragePath(supabase, existing.storage_path);
      }

      revalidateAdminAndPublic();
      return { ok: true, data: { id } };
    }

    const { data, error } = await supabase
      .from("products")
      .insert(payload)
      .select("id")
      .single();
    if (error) return { ok: false, error: error.message };
    revalidateAdminAndPublic();
    return { ok: true, data: { id: data.id } };
  } catch (err) {
    return handleActionError(err, "upsertProductItem");
  }
}

export async function deleteProductItemAction(id: string): Promise<ActionResponse> {
  try {
    const { supabase } = await assertAdminAction();
    const { data: existing } = await supabase
      .from("products")
      .select("storage_path")
      .eq("id", id)
      .maybeSingle();

    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };

    await cleanupStoragePath(supabase, existing?.storage_path);
    revalidateAdminAndPublic();
    return { ok: true };
  } catch (err) {
    return handleActionError(err, "deleteProductItem");
  }
}

// ==========================================================================
// Services (All 18 Offerings)
// ==========================================================================
export async function upsertServiceAction(
  input: unknown
): Promise<ActionResponse<{ id: string }>> {
  try {
    const { supabase } = await assertAdminAction();
    const parsed = serviceSchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: parseFirstError(parsed.error) };

    const { id, ...fields } = parsed.data;
    if (id) {
      const { data: existing } = await supabase
        .from("services")
        .select("storage_path")
        .eq("id", id)
        .maybeSingle();

      const { error } = await supabase.from("services").update(fields).eq("id", id);
      if (error) return { ok: false, error: error.message };

      if (existing?.storage_path && existing.storage_path !== fields.storage_path) {
        await cleanupStoragePath(supabase, existing.storage_path);
      }

      revalidateAdminAndPublic();
      return { ok: true, data: { id } };
    }

    const { data, error } = await supabase
      .from("services")
      .insert(fields)
      .select("id")
      .single();
    if (error) return { ok: false, error: error.message };
    revalidateAdminAndPublic();
    return { ok: true, data: { id: data.id } };
  } catch (err) {
    return handleActionError(err, "upsertService");
  }
}

export async function deleteServiceAction(id: string): Promise<ActionResponse> {
  try {
    const { supabase } = await assertAdminAction();
    const { data: existing } = await supabase
      .from("services")
      .select("storage_path")
      .eq("id", id)
      .maybeSingle();

    const { error } = await supabase.from("services").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };

    await cleanupStoragePath(supabase, existing?.storage_path);
    revalidateAdminAndPublic();
    return { ok: true };
  } catch (err) {
    return handleActionError(err, "deleteService");
  }
}

// ==========================================================================
// Gallery Items
// ==========================================================================
export async function upsertGalleryItemAction(
  input: unknown
): Promise<ActionResponse<{ id: string }>> {
  try {
    const { supabase } = await assertAdminAction();
    const parsed = galleryItemSchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: parseFirstError(parsed.error) };

    const { id, ...fields } = parsed.data;
    if (id) {
      const { data: existing } = await supabase
        .from("gallery_items")
        .select("storage_path")
        .eq("id", id)
        .maybeSingle();

      const { error } = await supabase
        .from("gallery_items")
        .update(fields)
        .eq("id", id);
      if (error) return { ok: false, error: error.message };

      if (existing?.storage_path && existing.storage_path !== fields.storage_path) {
        await cleanupStoragePath(supabase, existing.storage_path);
      }

      revalidateAdminAndPublic();
      return { ok: true, data: { id } };
    }

    const { data, error } = await supabase
      .from("gallery_items")
      .insert(fields)
      .select("id")
      .single();
    if (error) return { ok: false, error: error.message };
    revalidateAdminAndPublic();
    return { ok: true, data: { id: data.id } };
  } catch (err) {
    return handleActionError(err, "upsertGalleryItem");
  }
}

export async function deleteGalleryItemAction(id: string): Promise<ActionResponse> {
  try {
    const { supabase } = await assertAdminAction();
    const { data: existing } = await supabase
      .from("gallery_items")
      .select("storage_path")
      .eq("id", id)
      .maybeSingle();

    const { error } = await supabase.from("gallery_items").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };

    await cleanupStoragePath(supabase, existing?.storage_path);
    revalidateAdminAndPublic();
    return { ok: true };
  } catch (err) {
    return handleActionError(err, "deleteGalleryItem");
  }
}

// ==========================================================================
// Client Logos
// ==========================================================================
export async function upsertClientLogoAction(
  input: unknown
): Promise<ActionResponse<{ id: string }>> {
  try {
    const { supabase } = await assertAdminAction();
    const parsed = clientLogoSchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: parseFirstError(parsed.error) };

    const { id, ...fields } = parsed.data;
    if (id) {
      const { data: existing } = await supabase
        .from("client_logos")
        .select("storage_path")
        .eq("id", id)
        .maybeSingle();

      const { error } = await supabase
        .from("client_logos")
        .update(fields)
        .eq("id", id);
      if (error) return { ok: false, error: error.message };

      if (existing?.storage_path && existing.storage_path !== fields.storage_path) {
        await cleanupStoragePath(supabase, existing.storage_path);
      }

      revalidateAdminAndPublic();
      return { ok: true, data: { id } };
    }

    const { data, error } = await supabase
      .from("client_logos")
      .insert(fields)
      .select("id")
      .single();
    if (error) return { ok: false, error: error.message };
    revalidateAdminAndPublic();
    return { ok: true, data: { id: data.id } };
  } catch (err) {
    return handleActionError(err, "upsertClientLogo");
  }
}

export async function deleteClientLogoAction(id: string): Promise<ActionResponse> {
  try {
    const { supabase } = await assertAdminAction();
    const { data: existing } = await supabase
      .from("client_logos")
      .select("storage_path")
      .eq("id", id)
      .maybeSingle();

    const { error } = await supabase.from("client_logos").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };

    await cleanupStoragePath(supabase, existing?.storage_path);
    revalidateAdminAndPublic();
    return { ok: true };
  } catch (err) {
    return handleActionError(err, "deleteClientLogo");
  }
}

// ==========================================================================
// Enquiries
// ==========================================================================
export async function updateEnquiryStatusAction(input: unknown): Promise<ActionResponse> {
  try {
    const { supabase } = await assertAdminAction();
    const parsed = enquiryStatusSchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: parseFirstError(parsed.error) };

    const updatePayload: Record<string, unknown> = {
      status: parsed.data.status,
      archived_at: parsed.data.status === "archived" ? new Date().toISOString() : null,
    };
    if (parsed.data.admin_notes !== undefined) {
      updatePayload.admin_notes = parsed.data.admin_notes?.trim() || null;
    }

    const { error } = await supabase
      .from("enquiries")
      .update(updatePayload)
      .eq("id", parsed.data.id);
    if (error) return { ok: false, error: error.message };

    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (err) {
    return handleActionError(err, "updateEnquiryStatus");
  }
}

export async function deleteEnquiryAction(id: string): Promise<ActionResponse> {
  try {
    const { supabase } = await assertAdminAction();
    const { error } = await supabase.from("enquiries").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (err) {
    return handleActionError(err, "deleteEnquiry");
  }
}

// ==========================================================================
// SEO Metadata
// ==========================================================================
export async function upsertSeoMetadataAction(
  input: unknown
): Promise<ActionResponse<{ id: string }>> {
  try {
    const { supabase } = await assertAdminAction();
    const parsed = seoMetadataSchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: parseFirstError(parsed.error) };

    const { id, ...fields } = parsed.data;
    if (id) {
      const { error } = await supabase
        .from("seo_metadata")
        .update(fields)
        .eq("id", id);
      if (error) return { ok: false, error: error.message };
      revalidateAdminAndPublic();
      return { ok: true, data: { id } };
    }

    const { data, error } = await supabase
      .from("seo_metadata")
      .insert(fields)
      .select("id")
      .single();
    if (error) return { ok: false, error: error.message };
    revalidateAdminAndPublic();
    return { ok: true, data: { id: data.id } };
  } catch (err) {
    return handleActionError(err, "upsertSeoMetadata");
  }
}

export async function deleteSeoMetadataAction(id: string): Promise<ActionResponse> {
  try {
    const { supabase } = await assertAdminAction();
    const { error } = await supabase.from("seo_metadata").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidateAdminAndPublic();
    return { ok: true };
  } catch (err) {
    return handleActionError(err, "deleteSeoMetadata");
  }
}
