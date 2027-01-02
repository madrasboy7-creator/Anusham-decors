"use server";

import { createPublicClient } from "@/lib/supabase/public";
import { getSiteSettings } from "@/lib/queries";
import { enquirySchema } from "@/lib/validation";
import { buildEnquiryWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export interface SubmitEnquiryResult {
  ok: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  whatsappUrl?: string;
  summary?: {
    fullName: string;
    productService: string;
  };
}

export async function submitEnquiryAction(
  payload: {
    full_name: string;
    phone: string;
    product_service: string;
    message: string;
    source_page?: string;
    website?: string;
  }
): Promise<SubmitEnquiryResult> {
  // Simple bot honeypot check
  if (payload.website && payload.website.trim().length > 0) {
    return { ok: false, error: "Unable to process this request." };
  }

  const parsed = enquirySchema.safeParse({
    full_name: payload.full_name,
    phone: payload.phone,
    product_service: payload.product_service,
    message: payload.message,
    source_page: payload.source_page || "/contact",
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      ok: false,
      error: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  try {
    const supabase = createPublicClient();
    const { error: insertError } = await supabase.from("enquiries").insert({
      full_name: parsed.data.full_name,
      phone: parsed.data.phone,
      product_service: parsed.data.product_service,
      message: parsed.data.message,
      source_page: parsed.data.source_page,
    });

    if (insertError) {
      console.error("[submitEnquiryAction] DB insert failed:", insertError.message);
      return {
        ok: false,
        error:
          "We could not save your enquiry right now. Please try again or call/WhatsApp us directly.",
      };
    }

    const settings = await getSiteSettings();
    const waText = buildEnquiryWhatsAppMessage({
      businessName: settings?.business_name,
      fullName: parsed.data.full_name,
      phone: parsed.data.phone,
      productService: parsed.data.product_service,
      message: parsed.data.message,
    });
    const whatsappUrl = buildWhatsAppUrl(settings?.whatsapp_number, waText);

    return {
      ok: true,
      whatsappUrl,
      summary: {
        fullName: parsed.data.full_name,
        productService: parsed.data.product_service,
      },
    };
  } catch (err) {
    console.error("[submitEnquiryAction] Unexpected error:", err);
    return {
      ok: false,
      error:
        "A server error prevented saving your enquiry. Please call or message us directly on WhatsApp.",
    };
  }
}
