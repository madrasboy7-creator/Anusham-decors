import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { GalleryGridClient } from "@/components/public/GalleryGridClient";
import { PublicShell } from "@/components/public/PublicShell";
import { RevealOnScroll } from "@/components/public/RevealOnScroll";
import { buildPageMetadata } from "@/lib/metadata";
import {
  getClientLogos,
  getFeaturedCategories,
  getGalleryItems,
  getPageSections,
  getPrinciples,
  getServiceRegions,
  getSiteSettings,
} from "@/lib/queries";
import type { RangeGroupMeta } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/", {
    title: "Anusham Decors — Window Coverings & Interior Decor Solutions",
    description:
      "Anusham Decors — manufacturer and supplier of window covering products including Vertical Blinds, Roller Blinds, Wooden Venetian Blinds, Bamboo Blinds, Roman Blinds, Zebra & Triple Shade Blinds, Curtains, Wallpaper, PVC Exterior Blinds, Monsoon Blinds, Cellular Blinds, Upholstery, Awnings, Flooring and Carpets. Established in 2012.",
    image: "/images/big/ts2.jpg",
  });
}

export default async function HomePage() {
  const [settings, sections, featured, principles, clients, gallery, regions] =
    await Promise.all([
      getSiteSettings(),
      getPageSections("home"),
      getFeaturedCategories(),
      getPrinciples(),
      getClientLogos(),
      getGalleryItems("project_gallery"),
      getServiceRegions(),
    ]);

  const hero = sections.hero;
  const intro = sections.intro;
  const featuredHead = sections.featured_products;
  const interlude = sections.interlude;
  const rangeSection = sections.range_overview;

  const businessName = settings?.business_name || "Anusham Decors";
  const heroTitleParts = (hero?.title || businessName).split(/\s+/);
  const heroLine1 = heroTitleParts[0] || "Anusham";
  const heroLine2 = heroTitleParts.slice(1).join(" ") || "Decors";

  const rangeGroups = Array.isArray(rangeSection?.metadata?.groups)
    ? (rangeSection.metadata.groups as RangeGroupMeta[])
    : [];

  const waHref = buildWhatsAppUrl(
    settings?.whatsapp_number,
    `Hello ${businessName}, I would like to enquire about your window coverings.`
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: businessName,
    description:
      settings?.footer_description ||
      "Manufacturer and supplier of designer window blinds, curtains, wallpaper, monsoon blinds, mosquito nets, awnings, flooring, carpets and upholstery.",
    slogan: settings?.tagline || "Commitment in Quality Service",
    foundingDate: String(settings?.established_year || 2012),
    founder: settings?.contact_person
      ? { "@type": "Person", name: settings.contact_person }
      : undefined,
    telephone: settings?.phone_display || "+91-96294 44441",
    areaServed: regions.map((r) => r.name),
  };

  return (
    <PublicShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* 1. Architectural Hero */}
      <section
        aria-label="Introduction"
        className="relative flex min-h-[calc(88vh-78px)] w-full items-end overflow-hidden bg-[#1e3a07] text-white"
      >
        <img
          src={hero?.image_url || "/images/big/ts2.jpg"}
          alt={hero?.image_alt || `${businessName} triple shade blinds`}
          className="absolute inset-0 h-full w-full scale-[1.01] object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#193005]/92 via-[#234308]/48 to-[#193005]/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#193005]/78 via-[#193005]/22 to-transparent"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-col justify-between gap-10 px-5 pb-14 pt-20 md:px-10 md:pb-20 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            {hero?.eyebrow ? (
              <p className="mb-5 inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#cf9b63]">
                <span aria-hidden="true" className="h-[2px] w-8 bg-[#9dc333]" />
                {hero.eyebrow}
              </p>
            ) : null}

            <h1 className="font-display text-[clamp(3.2rem,8vw,6.4rem)] font-medium leading-[0.94] tracking-[-0.02em] text-white">
              <span className="block">{heroLine1}</span>
              <span className="block italic text-[#b3d38e]">{heroLine2}</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#f8f7f0]/90 md:text-lg">
              {hero?.body}{" "}
              {hero?.subtitle ? (
                <span className="italic text-[#cf9b63]">
                  &ldquo;{hero.subtitle}&rdquo;
                </span>
              ) : null}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href={hero?.cta_href || "/products"}
                className="inline-flex items-center gap-2.5 rounded-sm bg-[#326009] border border-[#9dc333]/60 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_12px_28px_rgba(25,48,5,0.4)] transition hover:bg-[#4c6a24]"
              >
                {hero?.cta_label || "View Products"}
                <ArrowRight className="h-4 w-4 text-[#9dc333]" />
              </Link>
              <Link
                href={hero?.secondary_cta_href || "/contact"}
                className="inline-flex items-center gap-2 rounded-sm border border-[#cf9b63] bg-white/10 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition hover:bg-[#cf9b63] hover:text-[#1f2817]"
              >
                {hero?.secondary_cta_label || "Contact Us"}
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-start gap-5 lg:items-end">
            {settings?.associated_brand ? (
              <div className="max-w-xs rounded-sm border border-[#b3d38e]/35 bg-[#214006]/72 p-5 backdrop-blur-md">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#cf9b63]">
                  {String(hero?.metadata?.aside_label || settings.associated_brand)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/86">
                  {String(
                    hero?.metadata?.aside_text ||
                      settings.associated_brand_note ||
                      ""
                  )}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* 2. Company Introduction — White Canvas */}
      <section id="intro" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <RevealOnScroll>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#4c6a24]">
                {intro?.eyebrow || `Welcome to ${businessName}`}
              </p>
              <h2 className="mt-3 font-display text-4xl font-medium leading-[1.08] tracking-[-0.015em] text-[#1f2817] sm:text-5xl">
                {intro?.title ||
                  "Manufacturer & Supplier of Designer Window Blinds"}
              </h2>
              <div aria-hidden="true" className="mt-4 h-[2px] w-14 bg-[#cf9b63]" />
              {intro?.body ? (
                <p className="mt-6 text-base leading-[1.78] text-[#3c4632]">
                  {intro.body}
                </p>
              ) : null}
              {intro?.secondary_body ? (
                <p className="mt-4 text-base leading-[1.78] text-[#56614a]">
                  {intro.secondary_body}
                </p>
              ) : null}

              <div className="mt-9 grid grid-cols-2 gap-6 border-y border-[#326009]/14 py-6 sm:grid-cols-3">
                <div>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#4c6a24]">
                    Established
                  </p>
                  <p className="mt-1 font-display text-3xl font-semibold text-[#326009]">
                    {settings?.established_year || 2012}
                  </p>
                </div>
                <div>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#4c6a24]">
                    Leadership
                  </p>
                  <p className="mt-1 font-display text-3xl font-semibold text-[#326009]">
                    {settings?.contact_person || "C. Mohan"}
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#4c6a24]">
                    Direct Contact
                  </p>
                  <a
                    href={`tel:${settings?.phone_raw || "+919629444441"}`}
                    className="mt-1 inline-block font-display text-2xl font-semibold text-[#326009] transition hover:text-[#4c6a24] sm:text-[1.75rem]"
                  >
                    {settings?.phone_display || "+91-96294 44441"}
                  </a>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href={intro?.cta_href || "/about"}
                  className="editorial-link text-[#326009]"
                >
                  {intro?.cta_label || "About Us"}
                  <ArrowRight className="h-3.5 w-3.5 text-[#cf9b63]" />
                </Link>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={120}>
              <div className="overflow-hidden rounded-sm border border-[#326009]/12 bg-[#f8f7f0] shadow-[0_24px_60px_rgba(31,40,23,0.1)]">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={intro?.image_url || "/images/big/wv4.jpg"}
                    alt={intro?.image_alt || "Wooden venetian blinds"}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs font-medium uppercase tracking-[0.16em] text-[#4c6a24]">
                <span>
                  {String(intro?.metadata?.caption_left || "Wooden Venetian Blinds")}
                </span>
                <span className="text-[#cf9b63]">
                  {String(intro?.metadata?.caption_right || businessName)}
                </span>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 3. Featured Product Categories — Warm Ivory */}
      <section className="border-y border-[#326009]/10 bg-[#f8f7f0] py-20 md:py-28">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <RevealOnScroll className="max-w-2xl">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#4c6a24]">
                {featuredHead?.eyebrow || "Products"}
              </p>
              <h2 className="mt-2 font-display text-4xl font-medium tracking-[-0.015em] text-[#1f2817] sm:text-5xl">
                {featuredHead?.title || "Featured Window Coverings"}
              </h2>
              {featuredHead?.subtitle ? (
                <p className="mt-3 text-base text-[#56614a]">
                  {featuredHead.subtitle}
                </p>
              ) : null}
            </RevealOnScroll>

            <Link
              href={featuredHead?.cta_href || "/products"}
              className="inline-flex w-fit items-center gap-2 rounded-sm bg-[#326009] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#4c6a24]"
            >
              {featuredHead?.cta_label || "View Products"}
              <ArrowRight className="h-3.5 w-3.5 text-[#9dc333]" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((cat, idx) => (
              <RevealOnScroll key={cat.id} delayMs={Math.min(idx * 60, 300)}>
                <Link
                  href={`/products/${cat.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#326009]/12 bg-white transition duration-300 hover:border-[#9dc333] hover:shadow-[0_18px_46px_rgba(50,96,9,0.1)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#eef0e5]">
                    <img
                      src={cat.cover_image_url || "/images/big/v1.jpg"}
                      alt={cat.cover_image_alt || cat.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-sm bg-[#326009]/92 px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.16em] text-[#b3d38e]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col border-t-2 border-transparent p-6 transition group-hover:border-[#cf9b63]">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-2xl font-semibold text-[#1f2817] transition group-hover:text-[#326009]">
                        {cat.name}
                      </h3>
                      <ArrowRight className="mt-1.5 h-4 w-4 shrink-0 text-[#cf9b63] transition group-hover:translate-x-1 group-hover:text-[#326009]" />
                    </div>
                    {cat.description ? (
                      <p className="mt-2.5 text-sm leading-relaxed text-[#56614a]">
                        {cat.description}
                      </p>
                    ) : null}
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Architectural Quote Interlude */}
      {interlude ? (
        <section className="relative flex min-h-[50vh] items-center justify-center overflow-hidden bg-[#214006] px-5 py-24 text-center text-white">
          <img
            src={interlude.image_url || "/images/big/ts3.jpg"}
            alt={interlude.image_alt || "Anusham Decors triple shade blinds"}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[#214006]/62" />
          <RevealOnScroll className="relative z-10 max-w-4xl">
            <p className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-[#cf9b63]">
              {settings?.tagline || "Commitment in Quality Service"}
            </p>
            <blockquote className="font-display text-3xl font-normal italic leading-[1.2] text-white sm:text-4xl lg:text-5xl">
              &ldquo;{interlude.quote}&rdquo;
            </blockquote>
          </RevealOnScroll>
        </section>
      ) : null}

      {/* 5. Five Core Principles — White Canvas */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <RevealOnScroll className="max-w-3xl">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#4c6a24]">
                About Us
              </p>
              <h2 className="mt-2 font-display text-4xl font-medium tracking-[-0.015em] text-[#1f2817] sm:text-5xl">
                Quality, Innovation, Design, Precision &amp; Presentation
              </h2>
            </RevealOnScroll>
            <Link href="/about#principles" className="editorial-link text-[#326009]">
              Read More
              <ArrowRight className="h-3.5 w-3.5 text-[#cf9b63]" />
            </Link>
          </div>

          <div className="divide-y divide-[#326009]/12 border-y border-[#326009]/12">
            {principles.map((p, idx) => (
              <RevealOnScroll key={p.id} delayMs={Math.min(idx * 50, 250)}>
                <article className="grid gap-3 py-7 md:grid-cols-[80px_240px_1fr] md:items-baseline md:gap-8 md:py-9">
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
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Range of Products & Services — Warm Ivory with Light Green Highlights */}
      <section className="border-y border-[#326009]/10 bg-[#f8f7f0] py-20 md:py-28">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <RevealOnScroll>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#4c6a24]">
                {rangeSection?.eyebrow || "Services"}
              </p>
              <h2 className="mt-2 font-display text-4xl font-medium tracking-[-0.015em] text-[#1f2817] sm:text-5xl">
                {rangeSection?.title || "Range of Products & Services"}
              </h2>
              {rangeSection?.subtitle ? (
                <p className="mt-2 text-base text-[#56614a]">
                  {rangeSection.subtitle}
                </p>
              ) : null}
            </RevealOnScroll>

            <Link
              href={rangeSection?.cta_href || "/services"}
              className="inline-flex w-fit items-center gap-2 rounded-sm border-2 border-[#326009] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#326009] transition hover:bg-[#326009] hover:text-white"
            >
              {rangeSection?.cta_label || "View Services"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {rangeGroups.map((group, idx) => (
              <RevealOnScroll key={group.title} delayMs={idx * 70}>
                <div className="flex h-full flex-col rounded-sm border border-[#326009]/12 border-t-4 border-t-[#326009] bg-white p-7 shadow-[0_10px_28px_rgba(31,40,23,0.04)]">
                  <span className="font-display text-2xl font-semibold text-[#cf9b63]">
                    {group.index}
                  </span>
                  <h3 className="mt-1.5 font-display text-3xl font-medium text-[#1f2817]">
                    {group.title}
                  </h3>
                  <ul className="mt-5 flex-1 space-y-2.5 text-sm leading-relaxed text-[#4f5944]">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9dc333]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 border-t border-[#326009]/10 pt-5">
                    <Link
                      href={group.linkHref}
                      className="editorial-link text-[#326009]"
                    >
                      {group.linkLabel}
                      <ArrowRight className="h-3.5 w-3.5 text-[#cf9b63]" />
                    </Link>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Client Logos Marquee — White */}
      <section aria-label="Our Clients" className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 text-center md:px-10">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#4c6a24]">
            Our Clients
          </p>
          <h2 className="mt-2 font-display text-4xl font-medium text-[#1f2817] sm:text-5xl">
            Trusted Across Institutions &amp; Hospitality
          </h2>
        </div>

        <div
          className="marquee-wrap mt-12 overflow-hidden py-3"
          role="region"
          aria-label="Client logos carousel"
        >
          <div className="marquee-track items-center">
            {clients.map((c) => (
              <div
                key={c.id}
                className="mx-3 flex h-24 w-44 shrink-0 items-center justify-center rounded-sm border border-[#326009]/12 bg-white px-5 py-3 shadow-[0_6px_18px_rgba(31,40,23,0.04)]"
              >
                <img
                  src={c.logo_url}
                  alt={c.alt_text}
                  loading="lazy"
                  className="max-h-14 w-auto object-contain"
                />
              </div>
            ))}
            {clients.map((c) => (
              <div
                key={`dup-${c.id}`}
                aria-hidden="true"
                className="marquee-duplicate mx-3 flex h-24 w-44 shrink-0 items-center justify-center rounded-sm border border-[#326009]/12 bg-white px-5 py-3 shadow-[0_6px_18px_rgba(31,40,23,0.04)]"
              >
                <img
                  src={c.logo_url}
                  alt=""
                  loading="lazy"
                  className="max-h-14 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Project Gallery Preview — Ivory */}
      <section id="gallery" className="border-t border-[#326009]/10 bg-[#f8f7f0] py-20 md:py-28">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#4c6a24]">
                Project Gallery
              </p>
              <h2 className="mt-2 font-display text-4xl font-medium text-[#1f2817] sm:text-5xl">
                Selected Installations
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <span className="rounded-sm border border-[#b3d38e] bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#326009]">
                {gallery.length} Photos
              </span>
              <Link href="/gallery" className="editorial-link text-[#326009]">
                Open Gallery
                <ArrowRight className="h-3.5 w-3.5 text-[#cf9b63]" />
              </Link>
            </div>
          </div>

          <GalleryGridClient
            items={gallery}
            compactInitialCount={8}
            columnsClass="grid-cols-2 md:grid-cols-4"
          />
        </div>
      </section>

      {/* 9. Contact & WhatsApp Enquiry CTA — Clean White */}
      <section className="border-t border-[#326009]/12 bg-white py-20 md:py-24">
        <div className="mx-auto max-w-3xl px-5 text-center md:px-10">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#4c6a24]">
            Contact Us
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium text-[#326009] sm:text-5xl">
            {businessName}
          </h2>
          <p className="mt-3 text-base text-[#56614a]">
            {[settings?.contact_person, settings?.phone_display]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-[#326009] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#4c6a24]"
            >
              Send Enquiry
              <ArrowRight className="h-4 w-4 text-[#9dc333]" />
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border-2 border-[#cf9b63] bg-transparent px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#1f2817] transition hover:bg-[#cf9b63] hover:text-[#1f2817]"
            >
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
