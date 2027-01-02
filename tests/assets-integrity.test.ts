import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  CLIENT_LOGOS_SEED,
  GALLERY_ITEMS_SEED,
  PAGE_SECTIONS_SEED,
  PRINCIPLES_SEED,
  PRODUCT_CATEGORIES_SEED,
  SERVICE_REGIONS_SEED,
  SERVICES_SEED,
  SITE_SETTINGS_SEED,
} from "@/lib/seed/anusham-content";

const publicDir = path.resolve(process.cwd(), "public");

function assertValidPublicImage(urlPath: string | null | undefined) {
  if (!urlPath) return;
  if (!urlPath.startsWith("/images/")) return;
  const fullPath = path.join(publicDir, urlPath.replace(/^\/+/, ""));
  expect(fs.existsSync(fullPath), `Missing public asset: ${urlPath}`).toBe(true);
  const buf = fs.readFileSync(fullPath);
  const isJpeg = buf[0] === 0xff && buf[1] === 0xd8;
  const isPng = buf[0] === 0x89 && buf[1] === 0x50;
  const isGif = buf[0] === 0x47 && buf[1] === 0x49;
  const isWebp =
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP";
  expect(
    isJpeg || isPng || isGif || isWebp,
    `Invalid image header (possible HTML stub): ${urlPath}`
  ).toBe(true);
}

describe("Migrated brand content and public assets integrity", () => {
  it("preserves exact business identity and catalog counts", () => {
    expect(SITE_SETTINGS_SEED.business_name).toBe("Anusham Decors");
    expect(SITE_SETTINGS_SEED.associated_brand).toBe("Nekha Blinds");
    expect(SITE_SETTINGS_SEED.established_year).toBe(2012);
    expect(SITE_SETTINGS_SEED.contact_person).toBe("C. Mohan");
    expect(SITE_SETTINGS_SEED.whatsapp_number).toBe("919629444441");

    expect(PRODUCT_CATEGORIES_SEED).toHaveLength(16);
    expect(PRODUCT_CATEGORIES_SEED.filter((c) => c.catalogue_page === 1)).toHaveLength(7);
    expect(PRODUCT_CATEGORIES_SEED.filter((c) => c.catalogue_page === 2)).toHaveLength(9);

    const totalProducts = PRODUCT_CATEGORIES_SEED.reduce(
      (sum, c) => sum + c.items.length,
      0
    );
    expect(totalProducts).toBe(71);
    expect(SERVICES_SEED).toHaveLength(18);
    expect(CLIENT_LOGOS_SEED).toHaveLength(20);
    expect(SERVICE_REGIONS_SEED).toHaveLength(14);
    expect(PRINCIPLES_SEED).toHaveLength(5);
    expect(
      GALLERY_ITEMS_SEED.filter((g) => g.collection === "project_gallery")
    ).toHaveLength(34);
    expect(
      GALLERY_ITEMS_SEED.filter((g) => g.collection === "about_archive")
    ).toHaveLength(8);
  });

  it("verifies every seeded image exists in public/images and is a valid binary image", () => {
    assertValidPublicImage(SITE_SETTINGS_SEED.brand_logo_url);
    assertValidPublicImage(SITE_SETTINGS_SEED.associated_brand_logo_url);

    for (const s of PAGE_SECTIONS_SEED) {
      assertValidPublicImage(s.image_url);
    }
    for (const c of CLIENT_LOGOS_SEED) {
      assertValidPublicImage(c.logo_url);
    }
    for (const cat of PRODUCT_CATEGORIES_SEED) {
      assertValidPublicImage(cat.cover_image_url);
      for (const item of cat.items) {
        assertValidPublicImage(item.image_url);
        assertValidPublicImage(item.thumbnail_url);
      }
    }
    for (const svc of SERVICES_SEED) {
      assertValidPublicImage(svc.image_url);
    }
    for (const g of GALLERY_ITEMS_SEED) {
      assertValidPublicImage(g.image_url);
    }
  });
});
