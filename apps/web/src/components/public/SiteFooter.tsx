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
  const officialLogo =
    settings.brand_logo_url || "/images/brand/anusham-logo-official.png";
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
    <footer className="border-t-4 border-[#cf9b63] bg-[#336109] text-white">
      <div className="mx-auto max-w-[1380px] px-5 pb-10 pt-14 md:px-10 md:pt-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.45fr_0.75fr_0.9fr_1.1fr]">
          <div>
            <Link href="/" className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9dc333]">
              <img
                src={officialLogo}
                alt={`${settings.business_name} — ${settings.tagline || "Commitment in Quality Service"}`}
                className="h-12 w-auto max-w-[290px] object-contain"
              />
            </Link>

            {settings.footer_description ? (
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/82">
                {settings.footer_description}
              </p>
            ) : null}

            <div className="mt-5 flex flex-wrap gap-2">
              {settings.established_year ? (
                <span className="inline-flex items-center rounded-sm border border-[#b3d38e]/35 bg-[#4c6a24]/55 px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[#f8f7f0]">
                  Established {settings.established_year}
                </span>
              ) : null}
              {settings.associated_brand ? (
                <span className="inline-flex items-center rounded-sm border border-[#cf9b63]/55 bg-white/8 px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[#f8f7f0]">
                  {settings.associated_brand}
                </span>
              ) : null}
            </div>

            {socialEntries.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-2.5">
                {socialEntries.map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm border border-white/25 px-3 py-1 text-xs uppercase tracking-[0.12em] text-white/85 transition hover:border-[#9dc333] hover:text-[#b3d38e]"
                  >
                    {platform}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#b3d38e]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/84">
              <li><Link href="/" className="transition hover:text-[#b3d38e]">Home</Link></li>
              <li><Link href="/about" className="transition hover:text-[#b3d38e]">About Us</Link></li>
              <li><Link href="/products" className="transition hover:text-[#b3d38e]">Window Blinds</Link></li>
              <li><Link href="/products/decor-exterior" className="transition hover:text-[#b3d38e]">Decor &amp; Exterior</Link></li>
              <li><Link href="/services" className="transition hover:text-[#b3d38e]">Services &amp; Specs</Link></li>
              <li><Link href="/gallery" className="transition hover:text-[#b3d38e]">Gallery</Link></li>
              <li><Link href="/contact" className="transition hover:text-[#b3d38e]">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#b3d38e]">
              Collections
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/84">
              <li><Link href="/products/vertical-blinds" className="transition hover:text-[#b3d38e]">Vertical Blinds</Link></li>
              <li><Link href="/products/roller-blinds" className="transition hover:text-[#b3d38e]">Roller Blinds</Link></li>
              <li><Link href="/products/wooden-venetian-blinds" className="transition hover:text-[#b3d38e]">Wooden Venetian &amp; Bamboo</Link></li>
              <li><Link href="/products/zebra-blinds" className="transition hover:text-[#b3d38e]">Zebra &amp; Triple Shade</Link></li>
              <li><Link href="/products/curtains" className="transition hover:text-[#b3d38e]">Curtains &amp; Roman Blinds</Link></li>
              <li><Link href="/products/wallpaper" className="transition hover:text-[#b3d38e]">Wallpaper &amp; Flooring</Link></li>
              <li><Link href="/products/awnings" className="transition hover:text-[#b3d38e]">Awnings &amp; Monsoon Blinds</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#b3d38e]">
              Contact &amp; Reach
            </p>
            <div className="mt-4 space-y-3 text-sm">
              {settings.contact_person ? (
                <div>
                  <span className="block text-[0.68rem] uppercase tracking-[0.16em] text-[#cf9b63]">
                    Contact Person
                  </span>
                  <p className="mt-0.5 text-white">{settings.contact_person}</p>
                </div>
              ) : null}

              {settings.phone_display ? (
                <div>
                  <span className="block text-[0.68rem] uppercase tracking-[0.16em] text-[#cf9b63]">
                    Direct Phone &amp; WhatsApp
                  </span>
                  <a
                    href={telHref}
                    className="mt-0.5 inline-block text-white transition hover:text-[#b3d38e]"
                  >
                    {settings.phone_display}
                  </a>
                </div>
              ) : null}

              {settings.email ? (
                <div>
                  <span className="block text-[0.68rem] uppercase tracking-[0.16em] text-[#cf9b63]">
                    Email
                  </span>
                  <a
                    href={`mailto:${settings.email}`}
                    className="mt-0.5 inline-block text-white transition hover:text-[#b3d38e]"
                  >
                    {settings.email}
                  </a>
                </div>
              ) : null}

              {settings.address ? (
                <div>
                  <span className="block text-[0.68rem] uppercase tracking-[0.16em] text-[#cf9b63]">
                    Address
                  </span>
                  <p className="mt-0.5 whitespace-pre-line text-white/85">
                    {settings.address}
                  </p>
                </div>
              ) : null}

              {regions.length > 0 ? (
                <div className="pt-2">
                  <span className="block text-[0.68rem] uppercase tracking-[0.16em] text-[#b3d38e]">
                    Service Regions
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                    {regions.map((r) => r.name).join(", ")}.
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/72 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {settings.copyright_name || settings.business_name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#b3d38e]"
            >
              Enquire on WhatsApp
            </a>
            <span aria-hidden="true">·</span>
            <Link href="/contact" className="transition hover:text-[#b3d38e]">
              Contact Page
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
