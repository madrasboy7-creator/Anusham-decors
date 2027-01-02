import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { GalleryGridClient } from "@/components/public/GalleryGridClient";
import { PageHero } from "@/components/public/PageHero";
import { PublicShell } from "@/components/public/PublicShell";
import { RevealOnScroll } from "@/components/public/RevealOnScroll";
import { buildPageMetadata } from "@/lib/metadata";
import {
  getGalleryItems,
  getPageSections,
  getPrinciples,
  getServiceRegions,
  getSiteSettings,
} from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/about", {
    title: "About Us — Anusham Decors",
    description:
      "Learn about Anusham Decors, established in 2012 under the leadership of C. Mohan. Discover our philosophy, five guiding principles and service regions.",
    image: "/images/big/w3.jpg",
  });
}

export default async function AboutPage() {
  const [settings, sections, principles, regions, archivePhotos] =
    await Promise.all([
      getSiteSettings(),
      getPageSections("about"),
      getPrinciples(),
      getServiceRegions(),
      getGalleryItems("about_archive"),
    ]);

  const profile = sections.profile;
  const motive = sections.motive_leadership;
  const businessName = settings?.business_name || "Anusham Decors";
  const officialLogo =
    settings?.brand_logo_url || "/images/brand/anusham-logo-official.png";

  return (
    <PublicShell>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        title="About Us"
        description={`${businessName} — "${settings?.tagline || "Commitment in Quality Service"}"`}
        metaLabel="Established"
        metaValue={String(settings?.established_year || 2012)}
      />

      {/* Company Profile */}
      <section className="bg-[#f8f7f0] py-20 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <RevealOnScroll>
              <div className="overflow-hidden rounded-sm border border-[#326009]/12 bg-white shadow-[0_18px_46px_rgba(31,40,23,0.08)]">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={profile?.image_url || "/images/big/w3.jpg"}
                    alt={profile?.image_alt || "Bamboo blinds by Anusham Decors"}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs font-medium uppercase tracking-[0.16em] text-[#4c6a24]">
                <span>{String(profile?.metadata?.caption_left || "Bamboo Blinds")}</span>
                <span className="text-[#cf9b63]">
                  {String(profile?.metadata?.caption_right || businessName)}
                </span>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={100}>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#4c6a24]">
                {profile?.eyebrow || businessName}
              </p>
              <h2 className="mt-3 font-display text-4xl font-medium text-[#1f2817] sm:text-5xl">
                {profile?.title || "Manufacturer & Supplier of Window Coverings"}
              </h2>
              <div aria-hidden="true" className="mt-4 h-[2px] w-14 bg-[#cf9b63]" />
              {profile?.body ? (
                <p className="mt-6 text-base leading-[1.8] text-[#3c4632]">
                  {profile.body}
                </p>
              ) : null}
              {profile?.secondary_body ? (
                <p className="mt-4 text-base leading-[1.8] text-[#56614a]">
                  {profile.secondary_body}
                </p>
              ) : null}
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Motive & Leadership */}
      <section className="border-y border-[#326009]/10 bg-white py-20 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <RevealOnScroll className="order-2 lg:order-1">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#4c6a24]">
                {motive?.eyebrow || `Established in ${settings?.established_year || 2012}`}
              </p>
              <h2 className="mt-3 font-display text-4xl font-medium text-[#1f2817] sm:text-5xl">
                {motive?.title || "Our Motive & Leadership"}
              </h2>
              {motive?.body ? (
                <p className="mt-6 font-display text-2xl italic leading-snug text-[#326009]">
                  &ldquo;{motive.body}&rdquo;
                </p>
              ) : null}
              {motive?.secondary_body ? (
                <p className="mt-5 text-base leading-[1.8] text-[#56614a]">
                  {motive.secondary_body}
                </p>
              ) : null}

              <div className="mt-8 flex items-center gap-4 border-t border-[#326009]/12 pt-6">
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm bg-[#326009] font-display text-xl font-semibold text-[#b3d38e]"
                >
                  {String(motive?.metadata?.leader_initials || "CM")}
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-[#1f2817]">
                    {String(
                      motive?.metadata?.leader_name ||
                        settings?.contact_person ||
                        "C. Mohan"
                    )}
                  </p>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#4c6a24]">
                    {businessName}
                    {settings?.phone_display ? ` · ${settings.phone_display}` : ""}
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={100} className="order-1 lg:order-2">
              <div className="overflow-hidden rounded-sm border border-[#326009]/12 bg-[#f8f7f0] shadow-[0_18px_46px_rgba(31,40,23,0.08)]">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={motive?.image_url || "/images/big/cb3.jpg"}
                    alt={motive?.image_alt || "Cellular blinds by Anusham Decors"}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Five Guiding Principles */}
      <section id="principles" className="bg-[#f8f7f0] py-20 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#4c6a24]">
            Principles
          </p>
          <h2 className="mt-2 mb-10 font-display text-4xl font-medium text-[#1f2817] sm:text-5xl">
            Quality, Innovation, Design, Precision &amp; Presentation
          </h2>

          <div className="divide-y divide-[#326009]/12 border-y border-[#326009]/12">
            {principles.map((p) => (
              <article
                key={p.id}
                className="grid gap-3 py-7 md:grid-cols-[80px_240px_1fr] md:items-baseline md:gap-8"
              >
                <span className="font-display text-3xl font-semibold text-[#cf9b63]">
                  {p.number_label}
                </span>
                <h3 className="font-display text-3xl font-medium text-[#326009]">
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#56614a] md:text-base">
                  {p.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Official Brand Logos */}
      <section className="border-y border-[#326009]/10 bg-white py-20">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#4c6a24]">
            Brand Identity
          </p>
          <h2 className="mt-2 mb-10 font-display text-4xl font-medium text-[#1f2817]">
            {businessName} &amp; {settings?.associated_brand || "Nekha Blinds"}
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-sm border border-[#326009]/15 bg-white text-center shadow-[0_10px_28px_rgba(31,40,23,0.05)]">
              <div className="flex h-40 items-center justify-center bg-[#336109] p-6">
                <img
                  src={officialLogo}
                  alt={`${businessName} official logo`}
                  className="max-h-24 w-auto object-contain"
                />
              </div>
              <div className="p-6">
                <p className="font-display text-2xl font-semibold text-[#326009]">
                  {businessName}
                </p>
                {settings?.tagline ? (
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#56614a]">
                    {settings.tagline}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="overflow-hidden rounded-sm border border-[#326009]/15 bg-white text-center shadow-[0_10px_28px_rgba(31,40,23,0.05)]">
              <div className="flex h-40 items-center justify-center bg-[#f8f7f0] p-6">
                <img
                  src={
                    settings?.associated_brand_logo_url ||
                    "/images/brand/nekha.jpg"
                  }
                  alt={`${settings?.associated_brand || "Nekha Blinds"} logo`}
                  className="max-h-28 w-auto object-contain"
                />
              </div>
              <div className="p-6">
                <p className="font-display text-2xl font-semibold text-[#326009]">
                  {settings?.associated_brand || "Nekha Blinds"}
                </p>
                {settings?.associated_brand_note ? (
                  <p className="mt-1 text-xs tracking-[0.04em] text-[#56614a]">
                    {settings.associated_brand_note}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Regions & Archive Snapshots */}
      <section className="bg-[#f8f7f0] py-20 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#4c6a24]">
            Service Regions
          </p>
          <h2 className="mt-2 font-display text-4xl font-medium text-[#1f2817]">
            Cities We Serve
          </h2>
          <div className="mt-7 flex flex-wrap gap-2.5">
            {regions.map((region) => (
              <span
                key={region.id}
                className="rounded-sm border border-[#b3d38e] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#326009]"
              >
                {region.name}
              </span>
            ))}
          </div>

          {archivePhotos.length > 0 ? (
            <div className="mt-16">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#4c6a24]">
                Project Snapshots
              </p>
              <h3 className="mt-2 mb-8 font-display text-3xl font-medium text-[#1f2817]">
                From Our Archive
              </h3>
              <GalleryGridClient
                items={archivePhotos}
                columnsClass="grid-cols-2 md:grid-cols-4"
              />
            </div>
          ) : null}

          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#326009]/12 pt-10">
            <div>
              <h3 className="font-display text-3xl font-medium text-[#1f2817]">
                Discuss Your Project
              </h3>
              <p className="mt-1 text-sm text-[#56614a]">
                {[settings?.contact_person, settings?.phone_display]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm bg-[#326009] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#4c6a24]"
              >
                Contact Us
                <ArrowRight className="h-3.5 w-3.5 text-[#9dc333]" />
              </Link>
              <Link
                href="/products"
                className="rounded-sm border-2 border-[#326009] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#326009] transition hover:bg-[#326009] hover:text-white"
              >
                View Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
