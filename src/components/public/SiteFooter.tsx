import Link from "next/link";
import type { ServiceRegion, SiteSettings } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function SiteFooter({
  settings,
  regions,
}: {
  settings: SiteSettings;
  regions: ServiceRegion[];
}) {
  const year = new Date().getFullYear();
  const monogram = (settings.business_name || "A").trim().charAt(0).toUpperCase();
  const telHref = settings.phone_raw
    ? `tel:${settings.phone_raw}`
    : "tel:+919629444441";
  const waHref = buildWhatsAppUrl(
    settings.whatsapp_number,
    `Hello ${settings.business_name}, I have an enquiry.`
  );
  const socialEntries = Object.entries(settings.social_links || {}).filter(
    ([, url]) => typeof url === "string" && url.trim().length > 0
  );

  return (
    <footer className="border-t border-[#21231e]/12 bg-[#1e211c] text-[#f6f2ea]">
      <div className="mx-auto max-w-[1380px] px-5 pb-10 pt-16 md:px-10 md:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1.1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#f6f2ea]/30 font-display text-2xl"
              >
                {monogram}
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display text-2xl font-medium">
                  {settings.business_name}
                </span>
                {settings.established_year ? (
                  <span className="text-[0.68rem] uppercase tracking-[0.18em] text-[#f6f2ea]/60">
                    Established {settings.established_year}
                  </span>
                ) : null}
              </span>
            </Link>

            {settings.tagline ? (
              <p className="mt-5 font-display text-xl italic text-[#d8ccb8]">
                &ldquo;{settings.tagline}&rdquo;
              </p>
            ) : null}

            {settings.footer_description ? (
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#f6f2ea]/70">
                {settings.footer_description}
              </p>
            ) : null}

            {settings.associated_brand ? (
              <div className="mt-5 inline-flex items-center rounded-sm border border-[#f6f2ea]/20 bg-white/5 px-3 py-1.5 text-[0.7rem] uppercase tracking-[0.16em] text-[#d8ccb8]">
                Associated Brand: {settings.associated_brand}
              </div>
            ) : null}

            {socialEntries.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-3">
                {socialEntries.map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm border border-white/20 px-3 py-1 text-xs uppercase tracking-[0.14em] text-[#f6f2ea]/80 transition hover:border-[#d8ccb8] hover:text-white"
                  >
                    {platform}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#c3b59e]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#f6f2ea]/78">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="transition hover:text-white">
                  Products — Window Blinds
                </Link>
              </li>
              <li>
                <Link
                  href="/products/decor-exterior"
                  className="transition hover:text-white"
                >
                  Products — Decor &amp; Exterior
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-white">
                  Services &amp; Specifications
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="transition hover:text-white">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#c3b59e]">
              Collections
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#f6f2ea]/78">
              <li>
                <Link
                  href="/products/vertical-blinds"
                  className="transition hover:text-white"
                >
                  Vertical Blinds
                </Link>
              </li>
              <li>
                <Link
                  href="/products/roller-blinds"
                  className="transition hover:text-white"
                >
                  Roller Blinds
                </Link>
              </li>
              <li>
                <Link
                  href="/products/wooden-venetian-blinds"
                  className="transition hover:text-white"
                >
                  Wooden Venetian &amp; Bamboo
                </Link>
              </li>
              <li>
                <Link
                  href="/products/zebra-blinds"
                  className="transition hover:text-white"
                >
                  Zebra &amp; Triple Shade
                </Link>
              </li>
              <li>
                <Link
                  href="/products/curtains"
                  className="transition hover:text-white"
                >
                  Curtains &amp; Roman Blinds
                </Link>
              </li>
              <li>
                <Link
                  href="/products/wallpaper"
                  className="transition hover:text-white"
                >
                  Wallpaper &amp; Flooring
                </Link>
              </li>
              <li>
                <Link
                  href="/products/awnings"
                  className="transition hover:text-white"
                >
                  Awnings &amp; Monsoon Blinds
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#c3b59e]">
              Contact &amp; Reach
            </p>
            <div className="mt-4 space-y-3 text-sm">
              {settings.contact_person ? (
                <div>
                  <span className="block text-[0.68rem] uppercase tracking-[0.16em] text-[#f6f2ea]/50">
                    Contact Person
                  </span>
                  <p className="mt-0.5 text-[#f6f2ea]/90">
                    {settings.contact_person}
                  </p>
                </div>
              ) : null}

              {settings.phone_display ? (
                <div>
                  <span className="block text-[0.68rem] uppercase tracking-[0.16em] text-[#f6f2ea]/50">
                    Direct Phone &amp; WhatsApp
                  </span>
                  <a
                    href={telHref}
                    className="mt-0.5 inline-block text-[#f6f2ea]/90 transition hover:text-white"
                  >
                    {settings.phone_display}
                  </a>
                </div>
              ) : null}

              {settings.email ? (
                <div>
                  <span className="block text-[0.68rem] uppercase tracking-[0.16em] text-[#f6f2ea]/50">
                    Email
                  </span>
                  <a
                    href={`mailto:${settings.email}`}
                    className="mt-0.5 inline-block text-[#f6f2ea]/90 transition hover:text-white"
                  >
                    {settings.email}
                  </a>
                </div>
              ) : null}

              {settings.address ? (
                <div>
                  <span className="block text-[0.68rem] uppercase tracking-[0.16em] text-[#f6f2ea]/50">
                    Address
                  </span>
                  <p className="mt-0.5 whitespace-pre-line text-[#f6f2ea]/80">
                    {settings.address}
                  </p>
                </div>
              ) : null}

              {regions.length > 0 ? (
                <div className="pt-2">
                  <span className="block text-[0.68rem] uppercase tracking-[0.16em] text-[#c3b59e]">
                    Service Regions
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#f6f2ea]/65">
                    {regions.map((r) => r.name).join(", ")}.
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#f6f2ea]/60 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {settings.copyright_name || settings.business_name}. All
            rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              Enquire on WhatsApp
            </a>
            <span aria-hidden="true">·</span>
            <Link href="/contact" className="transition hover:text-white">
              Contact Page
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
