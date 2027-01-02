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
            <div className="flex flex-col justify-between rounded-sm border border-[#21231e]/12 bg-[#ece4d7]/55 p-7 md:p-9">
              <div>
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#776a56]">
                  Contact Details
                </p>

                <dl className="mt-6 divide-y divide-[#21231e]/12">
                  <div className="py-4 first:pt-0">
                    <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-[#66655d]">
                      Company
                    </dt>
                    <dd className="mt-1 font-display text-3xl text-[#21231e]">
                      {businessName}
                    </dd>
                    <dd className="mt-1 text-xs text-[#5c5d55]">
                      {settings?.tagline ? `"${settings.tagline}"` : ""}
                      {settings?.established_year
                        ? ` · Established ${settings.established_year}`
                        : ""}
                    </dd>
                  </div>

                  {settings?.contact_person ? (
                    <div className="py-4">
                      <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-[#66655d]">
                        Contact Person
                      </dt>
                      <dd className="mt-1 font-display text-2xl text-[#21231e]">
                        {settings.contact_person}
                      </dd>
                      {settings.leadership_role ? (
                        <dd className="mt-0.5 text-xs text-[#5c5d55]">
                          {settings.leadership_role}
                        </dd>
                      ) : null}
                    </div>
                  ) : null}

                  <div className="py-4">
                    <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-[#66655d]">
                      Phone &amp; WhatsApp
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`tel:${phoneRaw}`}
                        className="font-display text-2xl text-[#21231e] transition hover:text-[#3f443a]"
                      >
                        {phoneDisplay}
                      </a>
                    </dd>
                    <dd className="mt-0.5 text-xs text-[#5c5d55]">
                      Direct telephone call or WhatsApp message
                    </dd>
                  </div>

                  {settings?.associated_brand ? (
                    <div className="py-4">
                      <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-[#66655d]">
                        Associated Brand
                      </dt>
                      <dd className="mt-1 font-display text-2xl text-[#21231e]">
                        {settings.associated_brand}
                      </dd>
                      {settings.associated_brand_note ? (
                        <dd className="mt-0.5 text-xs text-[#5c5d55]">
                          {settings.associated_brand_note}
                        </dd>
                      ) : null}
                    </div>
                  ) : null}

                  {settings?.email ? (
                    <div className="py-4">
                      <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-[#66655d]">
                        Email
                      </dt>
                      <dd className="mt-1 text-base text-[#21231e]">
                        <a
                          href={`mailto:${settings.email}`}
                          className="underline underline-offset-4 hover:text-[#3f443a]"
                        >
                          {settings.email}
                        </a>
                      </dd>
                    </div>
                  ) : null}

                  {settings?.address ? (
                    <div className="py-4">
                      <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-[#66655d]">
                        Address
                      </dt>
                      <dd className="mt-1 whitespace-pre-line text-sm text-[#3c3d36]">
                        {settings.address}
                      </dd>
                    </div>
                  ) : null}

                  {settings?.business_hours ? (
                    <div className="py-4">
                      <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-[#66655d]">
                        Business Hours
                      </dt>
                      <dd className="mt-1 text-sm text-[#3c3d36]">
                        {settings.business_hours}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a
                  href={`tel:${phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#3f443a] px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#f6f2ea] transition hover:bg-[#262922]"
                >
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#3f443a] px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#21231e] transition hover:bg-[#3f443a] hover:text-[#f6f2ea]"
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
          <div className="mt-16 border-t border-[#21231e]/12 pt-12">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#847763]">
              Service Regions
            </p>
            <h2 className="mt-2 font-display text-3xl text-[#21231e] sm:text-4xl">
              Cities We Serve
            </h2>
            <p className="mt-2 text-sm text-[#66655d]">
              Project execution across residential, commercial and hospitality destinations.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {regions.map((region) => (
                <span
                  key={region.id}
                  className="rounded-sm border border-[#21231e]/15 bg-[#fcfaf6] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#353730]"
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
