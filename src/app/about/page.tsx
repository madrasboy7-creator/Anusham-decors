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
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <RevealOnScroll>
              <div className="overflow-hidden rounded-sm border border-[#21231e]/10 bg-[#ece4d7]">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={profile?.image_url || "/images/big/w3.jpg"}
                    alt={profile?.image_alt || "Bamboo blinds by Anusham Decors"}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#66655d]">
                <span>
                  {String(profile?.metadata?.caption_left || "Bamboo Blinds")}
                </span>
                <span>
                  {String(profile?.metadata?.caption_right || businessName)}
                </span>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={100}>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#847763]">
                {profile?.eyebrow || businessName}
              </p>
              <h2 className="mt-3 font-display text-4xl font-normal text-[#21231e] sm:text-5xl">
                {profile?.title || "Manufacturer & Supplier of Window Coverings"}
              </h2>
              {profile?.body ? (
                <p className="mt-6 text-base leading-[1.8] text-[#4b4c45]">
                  {profile.body}
                </p>
              ) : null}
              {profile?.secondary_body ? (
                <p className="mt-4 text-base leading-[1.8] text-[#66655d]">
                  {profile.secondary_body}
                </p>
              ) : null}
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Motive & Leadership */}
      <section className="border-y border-[#21231e]/10 bg-[#fcfaf6] py-20 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <RevealOnScroll className="order-2 lg:order-1">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#847763]">
                {motive?.eyebrow || `Established in ${settings?.established_year || 2012}`}
              </p>
              <h2 className="mt-3 font-display text-4xl font-normal text-[#21231e] sm:text-5xl">
                {motive?.title || "Our Motive & Leadership"}
              </h2>
              {motive?.body ? (
                <p className="mt-6 font-display text-2xl italic leading-snug text-[#21231e]">
                  &ldquo;{motive.body}&rdquo;
                </p>
              ) : null}
              {motive?.secondary_body ? (
                <p className="mt-5 text-base leading-[1.8] text-[#5e5f57]">
                  {motive.secondary_body}
                </p>
              ) : null}

              <div className="mt-8 flex items-center gap-4 border-t border-[#21231e]/12 pt-6">
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm bg-[#3f443a] font-display text-xl text-[#f6f2ea]"
                >
                  {String(motive?.metadata?.leader_initials || "CM")}
                </div>
                <div>
                  <p className="font-display text-2xl text-[#21231e]">
                    {String(
                      motive?.metadata?.leader_name ||
                        settings?.contact_person ||
                        "C. Mohan"
                    )}
                  </p>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#66655d]">
                    {businessName}
                    {settings?.phone_display ? ` · ${settings.phone_display}` : ""}
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={100} className="order-1 lg:order-2">
              <div className="overflow-hidden rounded-sm border border-[#21231e]/10 bg-[#ece4d7]">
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
      <section id="principles" className="py-20 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#847763]">
            Principles
          </p>
          <h2 className="mt-2 mb-10 font-display text-4xl font-normal text-[#21231e] sm:text-5xl">
            Quality, Innovation, Design, Precision &amp; Presentation
          </h2>

          <div className="divide-y divide-[#21231e]/12 border-y border-[#21231e]/12">
            {principles.map((p) => (
              <article
                key={p.id}
                className="grid gap-3 py-7 md:grid-cols-[80px_240px_1fr] md:items-baseline md:gap-8"
              >
                <span className="font-display text-2xl text-[#8f826d]">
                  {p.number_label}
                </span>
                <h3 className="font-display text-3xl text-[#21231e]">
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#5c5d55] md:text-base">
                  {p.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Logos */}
      <section className="border-y border-[#21231e]/10 bg-[#ece4d7]/65 py-20">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#776a56]">
            Brand Identity
          </p>
          <h2 className="mt-2 mb-10 font-display text-4xl font-normal text-[#21231e]">
            {businessName} &amp; {settings?.associated_brand || "Nekha Blinds"}
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-sm border border-[#21231e]/10 bg-white p-8 text-center">
              <div className="mx-auto flex h-36 items-center justify-center">
                <img
                  src={settings?.brand_logo_url || "/images/brand/logo.jpg"}
                  alt={`${businessName} logo`}
                  className="max-h-32 w-auto object-contain"
                />
              </div>
              <p className="mt-5 font-display text-2xl text-[#21231e]">
                {businessName}
              </p>
              {settings?.tagline ? (
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#66655d]">
                  {settings.tagline}
                </p>
              ) : null}
            </div>

            <div className="rounded-sm border border-[#21231e]/10 bg-white p-8 text-center">
              <div className="mx-auto flex h-36 items-center justify-center">
                <img
                  src={
                    settings?.associated_brand_logo_url ||
                    "/images/brand/nekha.jpg"
                  }
                  alt={`${settings?.associated_brand || "Nekha Blinds"} logo`}
                  className="max-h-32 w-auto object-contain"
                />
              </div>
              <p className="mt-5 font-display text-2xl text-[#21231e]">
                {settings?.associated_brand || "Nekha Blinds"}
              </p>
              {settings?.associated_brand_note ? (
                <p className="mt-1 text-xs tracking-[0.04em] text-[#66655d]">
                  {settings.associated_brand_note}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* Service Regions & Archive Snapshots */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#847763]">
            Service Regions
          </p>
          <h2 className="mt-2 font-display text-4xl font-normal text-[#21231e]">
            Cities We Serve
          </h2>
          <div className="mt-7 flex flex-wrap gap-2.5">
            {regions.map((region) => (
              <span
                key={region.id}
                className="rounded-sm border border-[#21231e]/15 bg-[#fcfaf6] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#353730]"
              >
                {region.name}
              </span>
            ))}
          </div>

          {archivePhotos.length > 0 ? (
            <div className="mt-16">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#847763]">
                Project Snapshots
              </p>
              <h3 className="mt-2 mb-8 font-display text-3xl text-[#21231e]">
                From Our Archive
              </h3>
              <GalleryGridClient
                items={archivePhotos}
                columnsClass="grid-cols-2 md:grid-cols-4"
              />
            </div>
          ) : null}

          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#21231e]/12 pt-10">
            <div>
              <h3 className="font-display text-3xl text-[#21231e]">
                Discuss Your Project
              </h3>
              <p className="mt-1 text-sm text-[#66655d]">
                {[settings?.contact_person, settings?.phone_display]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm bg-[#3f443a] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#f6f2ea] transition hover:bg-[#262922]"
              >
                Contact Us
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/products"
                className="rounded-sm border border-[#3f443a] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#21231e] transition hover:bg-[#3f443a] hover:text-[#f6f2ea]"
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
