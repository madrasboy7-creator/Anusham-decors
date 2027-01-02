import { createPublicClient } from "@/lib/supabase/public";
import type {
  ClientLogo,
  GalleryItem,
  PageSection,
  Principle,
  ProductCategory,
  ProductItem,
  SeoMetadata,
  ServiceOffering,
  ServiceRegion,
  SiteSettings,
} from "@/lib/types";

export async function getSiteSettings(): Promise<SiteSettings | null> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("singleton_key", "default")
    .maybeSingle();

  if (error) {
    console.error("[getSiteSettings]", error.message);
    return null;
  }
  return data as SiteSettings | null;
}

export async function getPageSections(
  pageSlug: string
): Promise<Record<string, PageSection>> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("page_sections")
    .select("*")
    .eq("page_slug", pageSlug)
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error(`[getPageSections:${pageSlug}]`, error.message);
    return {};
  }

  const map: Record<string, PageSection> = {};
  for (const row of (data || []) as PageSection[]) {
    map[row.section_key] = row;
  }
  return map;
}

export async function getPrinciples(): Promise<Principle[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("principles")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("[getPrinciples]", error.message);
    return [];
  }
  return (data || []) as Principle[];
}

export async function getServiceRegions(): Promise<ServiceRegion[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("service_regions")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("[getServiceRegions]", error.message);
    return [];
  }
  return (data || []) as ServiceRegion[];
}

export async function getFeaturedCategories(): Promise<ProductCategory[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("product_categories")
    .select("*")
    .eq("is_published", true)
    .eq("is_featured", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("[getFeaturedCategories]", error.message);
    return [];
  }
  return (data || []) as ProductCategory[];
}

export async function getCategoriesWithProducts(
  cataloguePage?: 1 | 2
): Promise<ProductCategory[]> {
  const supabase = createPublicClient();
  let catQuery = supabase
    .from("product_categories")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (cataloguePage) {
    catQuery = catQuery.eq("catalogue_page", cataloguePage);
  }

  const [catRes, prodRes] = await Promise.all([
    catQuery,
    supabase
      .from("products")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true }),
  ]);

  if (catRes.error) {
    console.error("[getCategoriesWithProducts:categories]", catRes.error.message);
    return [];
  }
  if (prodRes.error) {
    console.error("[getCategoriesWithProducts:products]", prodRes.error.message);
  }

  const byCategory = new Map<string, ProductItem[]>();
  for (const item of (prodRes.data || []) as ProductItem[]) {
    const arr = byCategory.get(item.category_id) || [];
    arr.push(item);
    byCategory.set(item.category_id, arr);
  }

  return ((catRes.data || []) as ProductCategory[]).map((cat) => ({
    ...cat,
    products: byCategory.get(cat.id) || [],
  }));
}

export async function getCategoryBySlug(
  slug: string
): Promise<ProductCategory | null> {
  const supabase = createPublicClient();
  const { data: cat, error: catErr } = await supabase
    .from("product_categories")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (catErr || !cat) return null;

  const { data: products } = await supabase
    .from("products")
    .select("*")
    .eq("category_id", cat.id)
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  return {
    ...(cat as ProductCategory),
    products: (products || []) as ProductItem[],
  };
}

export async function getAllPublishedCategoriesBasic(): Promise<
  Pick<ProductCategory, "id" | "slug" | "name" | "catalogue_page" | "is_published">[]
> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("product_categories")
    .select("id, slug, name, catalogue_page, is_published")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error) return [];
  return (data || []) as Pick<
    ProductCategory,
    "id" | "slug" | "name" | "catalogue_page" | "is_published"
  >[];
}

export async function getServices(): Promise<ServiceOffering[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("services")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("[getServices]", error.message);
    return [];
  }
  return (data || []) as ServiceOffering[];
}

export async function getGalleryItems(
  collection: "project_gallery" | "about_archive" = "project_gallery"
): Promise<GalleryItem[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("gallery_items")
    .select("*")
    .eq("collection", collection)
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error(`[getGalleryItems:${collection}]`, error.message);
    return [];
  }
  return (data || []) as GalleryItem[];
}

export async function getClientLogos(): Promise<ClientLogo[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("client_logos")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("[getClientLogos]", error.message);
    return [];
  }
  return (data || []) as ClientLogo[];
}

export async function getSeoMetadata(
  pagePath: string
): Promise<SeoMetadata | null> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("seo_metadata")
    .select("*")
    .eq("page_path", pagePath)
    .maybeSingle();

  if (error) {
    console.error(`[getSeoMetadata:${pagePath}]`, error.message);
    return null;
  }
  return data as SeoMetadata | null;
}

export async function getEnquiryOptions(): Promise<string[]> {
  const [services, categories] = await Promise.all([
    getServices(),
    getAllPublishedCategoriesBasic(),
  ]);

  const seen = new Set<string>();
  const out: string[] = [];

  for (const svc of services) {
    const label = svc.enquiry_product_name || svc.title;
    if (label && !seen.has(label.toLowerCase())) {
      seen.add(label.toLowerCase());
      out.push(label);
    }
  }
  for (const cat of categories) {
    if (cat.name && !seen.has(cat.name.toLowerCase())) {
      seen.add(cat.name.toLowerCase());
      out.push(cat.name);
    }
  }
  return out;
}
