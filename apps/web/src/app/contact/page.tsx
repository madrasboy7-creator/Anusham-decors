import { MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import { EnquiryFormClient } from "@/components/public/EnquiryFormClient";
import { PageHero } from "@/components/public/PageHero";
import { PublicShell } from "@/components/public/PublicShell";
import { buildPageMetadata } from "@/lib/metadata";
import {
  getEnquiryOptions,
  getPageSections,
  getServiceRegions,
  getSiteSettings,
} from "@/lib/queries";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/contact", {
    title: "Contact Us — Anusham Decors",
    description:
      "Contact Anusham Decors and C. Mohan at +91-96294 44441 or send an enquiry for window blinds, curtains, wallpaper, awnings, flooring and upholstery.",
    image: "/images/big/ts2.jpg",
  });
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const [{ product }, settings, sections, options, regions] =
    await Promise.all([
      searchParams,
      getSiteSettings(),
      getPageSections("contact"),
      getEnquiryOptions(),
      getServiceRegions(),
    ]);

  const headerSection = sections.header;
  const businessName = settings?.business_name || "Anusham Decors";
  const phoneDisplay = settings?.phone_display || "+91-96294 44441";
  const phoneRaw = settings?.phone_raw || "+919629444441";
  const waHref = buildWhatsAppUrl(
    settings?.whatsapp_number,
    `Hello ${businessName}, I would like to enquire about your products.`
  );

  return (
    <PublicShell>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        title={headerSection?.title || "Contact Us"}
        description={
          headerSection?.subtitle ||
          `${settings?.contact_person || "C. Mohan"} · ${phoneDisplay}`
        }
        metaLabel="Direct Enquiry"
        metaValue={phoneDisplay}
      />

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            {/* Contact Details Card */}
            <div className="flex flex-col justify-between rounded-sm border border-[#1f2817]/12 bg-[#f0efe2]/55 p-7 md:p-9">
              <div>
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#4c6a24]">
                  Contact Details
                </p>

                <dl className="mt-6 divide-y divide-[#1f2817]/12">
                  <div className="py-4 first:pt-0">
                    <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-[#56614a]">
                      Company
                    </dt>
                    <dd className="mt-1 font-display text-3xl text-[#1f2817]">
                      {businessName}
                    </dd>
                    <dd className="mt-1 text-xs text-[#56614a]">
                      {settings?.tagline ? `"${settings.tagline}"` : ""}
                      {settings?.established_year
                        ? ` · Established ${settings.established_year}`
                        : ""}
                    </dd>
                  </div>

                  {settings?.contact_person ? (
                    <div className="py-4">
                      <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-[#56614a]">
                        Contact Person
                      </dt>
                      <dd className="mt-1 font-display text-2xl text-[#1f2817]">
                        {settings.contact_person}
                      </dd>
                      {settings.leadership_role ? (
                        <dd className="mt-0.5 text-xs text-[#56614a]">
                          {settings.leadership_role}
                        </dd>
                      ) : null}
                    </div>
                  ) : null}

                  <div className="py-4">
                    <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-[#56614a]">
                      Phone &amp; WhatsApp
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`tel:${phoneRaw}`}
                        className="font-display text-2xl text-[#1f2817] transition hover:text-[#326009]"
                      >
                        {phoneDisplay}
                      </a>
                    </dd>
                    <dd className="mt-0.5 text-xs text-[#56614a]">
                      Direct telephone call or WhatsApp message
                    </dd>
                  </div>

                  {settings?.associated_brand ? (
                    <div className="py-4">
                      <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-[#56614a]">
                        Associated Brand
                      </dt>
                      <dd className="mt-1 font-display text-2xl text-[#1f2817]">
                        {settings.associated_brand}
                      </dd>
                      {settings.associated_brand_note ? (
                        <dd className="mt-0.5 text-xs text-[#56614a]">
                          {settings.associated_brand_note}
                        </dd>
                      ) : null}
                    </div>
                  ) : null}

                  {settings?.email ? (
                    <div className="py-4">
                      <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-[#56614a]">
                        Email
                      </dt>
                      <dd className="mt-1 text-base text-[#1f2817]">
                        <a
                          href={`mailto:${settings.email}`}
                          className="underline underline-offset-4 hover:text-[#326009]"
                        >
                          {settings.email}
                        </a>
                      </dd>
                    </div>
                  ) : null}

                  {settings?.address ? (
                    <div className="py-4">
                      <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-[#56614a]">
                        Address
                      </dt>
                      <dd className="mt-1 whitespace-pre-line text-sm text-[#1f2817]">
                        {settings.address}
                      </dd>
                    </div>
                  ) : null}

                  {settings?.business_hours ? (
                    <div className="py-4">
                      <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-[#56614a]">
                        Business Hours
                      </dt>
                      <dd className="mt-1 text-sm text-[#1f2817]">
                        {settings.business_hours}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a
                  href={`tel:${phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#326009] px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#f8f7f0] transition hover:bg-[#4c6a24]"
                >
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#326009] px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#1f2817] transition hover:bg-[#326009] hover:text-[#f8f7f0]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Open WhatsApp
                </a>
              </div>
            </div>

            {/* Supabase + WhatsApp Enquiry Form */}
            <EnquiryFormClient
              options={options}
              initialProduct={product || ""}
              phoneDisplay={phoneDisplay}
            />
          </div>

          {/* Service Regions */}
          <div className="mt-16 border-t border-[#1f2817]/12 pt-12">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#4c6a24]">
              Service Regions
            </p>
            <h2 className="mt-2 font-display text-3xl text-[#1f2817] sm:text-4xl">
              Cities We Serve
            </h2>
            <p className="mt-2 text-sm text-[#56614a]">
              Project execution across residential, commercial and hospitality destinations.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {regions.map((region) => (
                <span
                  key={region.id}
                  className="rounded-sm border border-[#1f2817]/15 bg-[#ffffff] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#326009]"
                >
                  {region.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
