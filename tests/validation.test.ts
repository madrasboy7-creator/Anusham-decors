import { describe, expect, it } from "vitest";
import { enquiriesToCsv, escapeCsvCell } from "@/lib/csv";
import { isValidImageMagicBytes } from "@/lib/media";
import {
  enquirySchema,
  safeUrlSchema,
  siteSettingsSchema,
  slugify,
  validateImageUpload,
} from "@/lib/validation";
import { buildEnquiryWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

describe("Validation schemas", () => {
  it("accepts valid public enquiries", () => {
    const res = enquirySchema.safeParse({
      full_name: "Priya Krishnan",
      phone: "+91 98765 43210",
      product_service: "Vertical Blinds",
      message: "Need vertical blinds for 6 office windows in Chennai.",
    });
    expect(res.success).toBe(true);
  });

  it("rejects short phone numbers and empty messages", () => {
    const res = enquirySchema.safeParse({
      full_name: "A",
      phone: "12345",
      product_service: "",
      message: "Hi",
    });
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.error.issues.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("rejects unsafe javascript: and protocol-relative URLs", () => {
    expect(safeUrlSchema.safeParse("javascript:alert(1)").success).toBe(false);
    expect(safeUrlSchema.safeParse("//evil.example/x").success).toBe(false);
    expect(safeUrlSchema.safeParse("/images/big/ts2.jpg").success).toBe(true);
    expect(safeUrlSchema.safeParse("https://example.com/a.jpg").success).toBe(true);
  });

  it("validates WhatsApp digits-only constraint in site settings", () => {
    expect(
      siteSettingsSchema.safeParse({
        business_name: "Anusham Decors",
        whatsapp_number: "919629444441",
      }).success
    ).toBe(true);
    expect(
      siteSettingsSchema.safeParse({
        business_name: "Anusham Decors",
        whatsapp_number: "+91-96294-44441",
      }).success
    ).toBe(false);
  });

  it("validates image upload MIME type and size limits", () => {
    expect(
      validateImageUpload({ type: "image/jpeg", size: 250000, name: "a.jpg" })
    ).toBeNull();
    expect(
      validateImageUpload({ type: "text/html", size: 1200, name: "evil.html" })
    ).not.toBeNull();
    expect(
      validateImageUpload({ type: "image/png", size: 6 * 1024 * 1024, name: "big.png" })
    ).not.toBeNull();
  });

  it("slugifies strings cleanly", () => {
    expect(slugify("Wooden Roller & Bamboo Blinds!")).toBe(
      "wooden-roller-bamboo-blinds"
    );
  });
});

describe("Media magic bytes validation", () => {
  it("recognizes valid JPEG and PNG headers and rejects HTML", () => {
    const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0]);
    const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
    const html = new TextEncoder().encode("<!DOCTYPE html><html>");
    expect(isValidImageMagicBytes(jpeg, "image/jpeg")).toBe(true);
    expect(isValidImageMagicBytes(png, "image/png")).toBe(true);
    expect(isValidImageMagicBytes(html, "image/jpeg")).toBe(false);
  });
});

describe("WhatsApp helpers", () => {
  it("builds properly encoded wa.me URL", () => {
    const msg = buildEnquiryWhatsAppMessage({
      businessName: "Anusham Decors",
      fullName: "Arun",
      phone: "+91 90000 11111",
      productService: "Zebra Blinds",
      message: "Looking for living room installation.",
    });
    const url = buildWhatsAppUrl("919629444441", msg);
    expect(url.startsWith("https://wa.me/919629444441?text=")).toBe(true);
    expect(decodeURIComponent(url)).toContain("Zebra Blinds");
    expect(decodeURIComponent(url)).toContain("Anusham Decors");
  });
});

describe("CSV export safety", () => {
  it("neutralizes spreadsheet formula injection", () => {
    expect(escapeCsvCell("=cmd|' /C calc'!A0")).toBe(`"'=cmd|' /C calc'!A0"`);
    expect(escapeCsvCell(`Hello "world"`)).toBe(`"Hello ""world"""`);
  });

  it("serializes enquiry records with header row", () => {
    const csv = enquiriesToCsv([
      {
        id: "00000000-0000-0000-0000-000000000001",
        full_name: "Test Lead",
        phone: "+919876543210",
        product_service: "Curtains",
        message: "Need bedroom curtains.",
        source_page: "/contact",
        status: "new",
        admin_notes: null,
        archived_at: null,
        created_at: "2027-01-02T10:00:00Z",
        updated_at: "2027-01-02T10:00:00Z",
      },
    ]);
    const lines = csv.split("\r\n");
    expect(lines).toHaveLength(2);
    expect(lines[0]).toContain("Full Name");
    expect(lines[1]).toContain("Test Lead");
  });
});
