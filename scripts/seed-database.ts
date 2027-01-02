/**
 * Database seed runner — executes supabase/seed.sql via Supabase REST client
 * when run with SUPABASE_SECRET_KEY, covering all content tables idempotently.
 */
import { createClient } from "@supabase/supabase-js";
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

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!url || !secretKey) {
    console.error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SECRET_KEY. You can also run supabase/seed.sql directly in the Supabase SQL Editor."
    );
    process.exit(1);
  }

  const supabase = createClient(url, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const must = (label: string, error: { message: string } | null) => {
    if (error) throw new Error(`[${label}] ${error.message}`);
    console.log(`Seeded ${label}`);
  };

  must(
    "site_settings",
    (
      await supabase
        .from("site_settings")
        .upsert(SITE_SETTINGS_SEED, { onConflict: "singleton_key" })
    ).error
  );

  must(
    "page_sections",
    (
      await supabase
        .from("page_sections")
        .upsert(PAGE_SECTIONS_SEED, {
          onConflict: "page_slug,section_key",
          ignoreDuplicates: true,
        })
    ).error
  );

  must(
    "principles",
    (
      await supabase
        .from("principles")
        .upsert(PRINCIPLES_SEED, { onConflict: "title", ignoreDuplicates: true })
    ).error
  );

  must(
    "service_regions",
    (
      await supabase
        .from("service_regions")
        .upsert(SERVICE_REGIONS_SEED, { onConflict: "name", ignoreDuplicates: true })
    ).error
  );

  must(
    "client_logos",
    (
      await supabase
        .from("client_logos")
        .upsert(CLIENT_LOGOS_SEED, { onConflict: "name", ignoreDuplicates: true })
    ).error
  );

  for (const cat of PRODUCT_CATEGORIES_SEED) {
    const { items, ...catRow } = cat;
    const { error: catErr } = await supabase
      .from("product_categories")
      .upsert(catRow, { onConflict: "slug", ignoreDuplicates: true });
    if (catErr) throw new Error(`[category:${cat.slug}] ${catErr.message}`);

    const { data: savedCat, error: fetchErr } = await supabase
      .from("product_categories")
      .select("id")
      .eq("slug", cat.slug)
      .single();
    if (fetchErr || !savedCat) {
      throw new Error(`[category-fetch:${cat.slug}] ${fetchErr?.message}`);
    }

    const productRows = items.map((item) => ({
      category_id: savedCat.id,
      slug: item.slug,
      title: item.title,
      caption: item.caption,
      description: cat.description,
      specifications: cat.specifications,
      image_url: item.image_url,
      thumbnail_url: item.thumbnail_url,
      image_alt: item.image_alt,
      is_partial_asset: Boolean(item.is_partial_asset),
      sort_order: item.sort_order,
      is_published: true,
    }));

    const { error: prodErr } = await supabase
      .from("products")
      .upsert(productRows, { onConflict: "slug", ignoreDuplicates: true });
    if (prodErr) throw new Error(`[products:${cat.slug}] ${prodErr.message}`);
  }
  console.log("Seeded product_categories and products");

  must(
    "services",
    (
      await supabase
        .from("services")
        .upsert(SERVICES_SEED, { onConflict: "slug", ignoreDuplicates: true })
    ).error
  );

  must(
    "gallery_items",
    (
      await supabase
        .from("gallery_items")
        .upsert(GALLERY_ITEMS_SEED, {
          onConflict: "collection,image_url",
          ignoreDuplicates: true,
        })
    ).error
  );

  must(
    "seo_metadata",
    (
      await supabase
        .from("seo_metadata")
        .upsert(SEO_METADATA_SEED, {
          onConflict: "page_path",
          ignoreDuplicates: true,
        })
    ).error
  );

  console.log("Database seed completed cleanly.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
