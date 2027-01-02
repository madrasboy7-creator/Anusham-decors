"use client";

import { ArrowRight, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { useState } from "react";
import { submitEnquiryAction } from "@/app/actions/public";

export function EnquiryFormClient({
  options,
  initialProduct = "",
  phoneDisplay,
}: {
  options: string[];
  initialProduct?: string;
  phoneDisplay: string;
}) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [productService, setProductService] = useState(() => {
    if (!initialProduct) return "";
    const match = options.find(
      (opt) =>
        opt.toLowerCase() === initialProduct.toLowerCase() ||
        opt.toLowerCase().includes(initialProduct.toLowerCase())
    );
    return match || initialProduct;
  });
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{
    whatsappUrl: string;
    fullName: string;
    productService: string;
  } | null>(null);

  const normalizedOptions = (() => {
    const list = [...options];
    if (
      initialProduct &&
      !list.some((o) => o.toLowerCase() === initialProduct.toLowerCase())
    ) {
      list.unshift(initialProduct);
    }
    return list;
  })();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);
    setFieldErrors({});

    // Quick client-side feedback before roundtrip
    const localErrors: Record<string, string> = {};
    if (fullName.trim().length < 2)
      localErrors.full_name = "Please enter your full name.";
    if (phone.replace(/\D/g, "").length < 10)
      localErrors.phone = "Please enter a valid 10-digit phone number.";
    if (!productService.trim())
      localErrors.product_service = "Please select a product or service.";
    if (message.trim().length < 6)
      localErrors.message = "Please include a short note about your requirement.";

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitEnquiryAction({
        full_name: fullName,
        phone,
        product_service: productService,
        message,
        source_page: "/contact",
        website,
      });

      if (!result.ok) {
        if (result.fieldErrors) setFieldErrors(result.fieldErrors);
        setServerError(result.error || "Unable to submit your enquiry.");
        return;
      }

      setSuccess({
        whatsappUrl: result.whatsappUrl || "",
        fullName: result.summary?.fullName || fullName,
        productService: result.summary?.productService || productService,
      });
      setFullName("");
      setPhone("");
      setMessage("");
    } catch {
      setServerError(
        "A network error occurred while saving your enquiry. Please try again or call us directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-sm border border-[#21231e]/12 bg-[#fcfaf6] p-6 shadow-[0_20px_50px_rgba(33,35,30,0.05)] md:p-10">
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#7c715e]">
        Send an Enquiry
      </p>
      <h2 className="mt-2 font-display text-3xl text-[#21231e] md:text-4xl">
        Request a Consultation
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[#66655d]">
        Your enquiry is saved directly to our system and prepared as a ready-to-send WhatsApp message to{" "}
        <span className="font-medium text-[#21231e]">{phoneDisplay}</span>.
      </p>

      {success ? (
        <div
          role="status"
          className="mt-6 rounded-sm border border-[#3f443a]/25 bg-[#ece4d7]/55 p-6"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#3f443a]" />
            <div className="space-y-3">
              <div>
                <h3 className="font-display text-2xl text-[#21231e]">
                  Enquiry Saved
                </h3>
                <p className="mt-1 text-sm text-[#4a4b44]">
                  Thank you, <strong>{success.fullName}</strong>. Your enquiry regarding{" "}
                  <strong>{success.productService}</strong> has been recorded safely.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                {success.whatsappUrl ? (
                  <a
                    href={success.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#3f443a] px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#f6f2ea] transition hover:bg-[#262922]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send on WhatsApp
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => setSuccess(null)}
                  className="rounded-sm border border-[#21231e]/25 px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#21231e] transition hover:border-[#21231e]"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
        {/* Honeypot anti-spam field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="company-website">Website</label>
          <input
            id="company-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enquiry-full-name"
              className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#45473e]"
            >
              Full Name <span className="text-[#9d4a3a]">*</span>
            </label>
            <input
              id="enquiry-full-name"
              name="full_name"
              type="text"
              autoComplete="name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your full name"
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3.5 py-3 text-sm text-[#21231e] placeholder:text-[#8c8a81] focus:border-[#3f443a] focus:outline-none focus:ring-2 focus:ring-[#3f443a]/15"
            />
            {fieldErrors.full_name ? (
              <p className="mt-1.5 text-xs text-[#9d3326]" role="alert">
                {fieldErrors.full_name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="enquiry-phone"
              className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#45473e]"
            >
              Phone Number <span className="text-[#9d4a3a]">*</span>
            </label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3.5 py-3 text-sm text-[#21231e] placeholder:text-[#8c8a81] focus:border-[#3f443a] focus:outline-none focus:ring-2 focus:ring-[#3f443a]/15"
            />
            {fieldErrors.phone ? (
              <p className="mt-1.5 text-xs text-[#9d3326]" role="alert">
                {fieldErrors.phone}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="enquiry-product"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#45473e]"
          >
            Product / Service <span className="text-[#9d4a3a]">*</span>
          </label>
          <select
            id="enquiry-product"
            name="product_service"
            required
            value={productService}
            onChange={(e) => setProductService(e.target.value)}
            className="w-full rounded-sm border border-[#21231e]/18 bg-white px-3.5 py-3 text-sm text-[#21231e] focus:border-[#3f443a] focus:outline-none focus:ring-2 focus:ring-[#3f443a]/15"
          >
            <option value="">Select a product or service</option>
            {normalizedOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.product_service ? (
            <p className="mt-1.5 text-xs text-[#9d3326]" role="alert">
              {fieldErrors.product_service}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="enquiry-message"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#45473e]"
          >
            Message <span className="text-[#9d4a3a]">*</span>
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your city, space type (home / office / hotel), approximate window count or specific requirement..."
            className="w-full resize-y rounded-sm border border-[#21231e]/18 bg-white px-3.5 py-3 text-sm text-[#21231e] placeholder:text-[#8c8a81] focus:border-[#3f443a] focus:outline-none focus:ring-2 focus:ring-[#3f443a]/15"
          />
          {fieldErrors.message ? (
            <p className="mt-1.5 text-xs text-[#9d3326]" role="alert">
              {fieldErrors.message}
            </p>
          ) : null}
        </div>

        {serverError ? (
          <div
            role="alert"
            className="rounded-sm border border-[#9d3326]/30 bg-[#9d3326]/8 px-4 py-3 text-sm text-[#7f2318]"
          >
            {serverError}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#3f443a] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#f6f2ea] transition hover:bg-[#262922] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving Enquiry...
            </>
          ) : (
            <>
              Submit Enquiry
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
