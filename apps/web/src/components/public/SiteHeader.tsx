"use client";

import { ChevronDown, Menu, MessageCircle, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface SiteHeaderProps {
  businessName: string;
  logoUrl: string | null;
  establishedYear: number | null;
  associatedBrand: string | null;
  contactPerson: string | null;
  phoneDisplay: string | null;
  phoneRaw: string | null;
  whatsappNumber: string | null;
  transparentOnTop?: boolean;
}

export function SiteHeader({
  businessName,
  logoUrl,
  contactPerson,
  phoneDisplay,
  phoneRaw,
  whatsappNumber,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [dropdownPath, setDropdownPath] = useState<string | null>(null);
  const mobileOpen = mobileMenuPath === pathname;
  const dropdownOpen = dropdownPath === pathname;
  const setMobileOpen = (open: boolean) =>
    setMobileMenuPath(open ? pathname : null);
  const setDropdownOpen = (open: boolean) =>
    setDropdownPath(open ? pathname : null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docH > 0 ? Math.min(Math.max(y / docH, 0), 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const officialLogo = logoUrl || "/images/brand/anusham-logo-official.png";
  const telHref = phoneRaw ? `tel:${phoneRaw}` : "tel:+919629444441";
  const waHref = buildWhatsAppUrl(
    whatsappNumber,
    `Hello ${businessName}, I would like to enquire about your window coverings.`
  );

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* #336109 matches the exact background of the official uploaded logo for a seamless lockup */}
      <header
        className={`fixed inset-x-0 top-0 z-40 bg-[#336109] text-white transition-shadow duration-300 ${
          scrolled
            ? "shadow-[0_10px_30px_rgba(33,64,6,0.28)]"
            : "border-b border-[#b3d38e]/18"
        }`}
      >
        <div className="mx-auto flex h-[78px] max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <Link
            href="/"
            aria-label={`${businessName} Home`}
            className="flex shrink-0 items-center rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9dc333]"
          >
            <img
              src={officialLogo}
              alt={`${businessName} — Commitment in Quality Service`}
              className="h-10 w-auto max-w-[230px] object-contain sm:h-11 sm:max-w-[270px]"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-7"
          >
            {[
              { href: "/", label: "Home" },
              { href: "/about", label: "About" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-[0.78rem] uppercase tracking-[0.15em] transition ${
                  isActive(item.href)
                    ? "font-semibold text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#cf9b63]"
                    : "text-white/85 hover:text-[#b3d38e]"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownPath(dropdownOpen ? null : pathname)}
                aria-haspopup="menu"
                aria-expanded={dropdownOpen}
                className={`relative inline-flex items-center gap-1 py-1 text-[0.78rem] uppercase tracking-[0.15em] transition ${
                  isActive("/products")
                    ? "font-semibold text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#cf9b63]"
                    : "text-white/85 hover:text-[#b3d38e]"
                }`}
              >
                Products
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {dropdownOpen ? (
                <div
                  role="menu"
                  className="absolute left-0 top-full w-[320px] pt-3"
                >
                  <div className="overflow-hidden rounded-sm border border-[#326009]/15 bg-white p-2 text-[#1f2817] shadow-[0_24px_60px_rgba(31,40,23,0.18)]">
                    <Link
                      href="/products"
                      role="menuitem"
                      className="block rounded-sm px-3.5 py-3 transition hover:bg-[#f8f7f0]"
                    >
                      <p className="font-display text-lg font-semibold leading-tight text-[#326009]">
                        Window Blinds
                      </p>
                      <p className="mt-0.5 text-xs text-[#56614a]">
                        Vertical, Roller, Wooden, Zebra, Cellular &amp; Triple Shade
                      </p>
                    </Link>
                    <Link
                      href="/products/decor-exterior"
                      role="menuitem"
                      className="block rounded-sm px-3.5 py-3 transition hover:bg-[#f8f7f0]"
                    >
                      <p className="font-display text-lg font-semibold leading-tight text-[#326009]">
                        Curtains, Decor &amp; Exterior
                      </p>
                      <p className="mt-0.5 text-xs text-[#56614a]">
                        Curtains, Wallpaper, Roman, Monsoon, Flooring &amp; Awnings
                      </p>
                    </Link>
                    <div className="my-1.5 h-px bg-[#326009]/12" />
                    <Link
                      href="/services"
                      role="menuitem"
                      className="block rounded-sm px-3.5 py-2.5 transition hover:bg-[#f8f7f0]"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4c6a24]">
                        All 18 Specifications →
                      </p>
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>

            {[
              { href: "/services", label: "Services" },
              { href: "/gallery", label: "Gallery" },
              { href: "/contact", label: "Contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-[0.78rem] uppercase tracking-[0.15em] transition ${
                  isActive(item.href)
                    ? "font-semibold text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#cf9b63]"
                    : "text-white/85 hover:text-[#b3d38e]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            {phoneDisplay ? (
              <a
                href={telHref}
                aria-label={`Call ${contactPerson || businessName} at ${phoneDisplay}`}
                className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.05em] text-[#f8f7f0]/92 transition hover:text-[#b3d38e]"
              >
                <Phone className="h-3.5 w-3.5 text-[#cf9b63]" />
                {phoneDisplay}
              </a>
            ) : null}

            <Link
              href="/contact"
              className="rounded-sm bg-[#cf9b63] px-5 py-2.5 text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-[#1f2817] transition hover:bg-[#9dc333] hover:text-[#1f2817]"
            >
              Enquire
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/30 text-white lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        <div
          aria-hidden="true"
          className="h-[2px] w-full origin-left bg-[#9dc333] transition-transform duration-150"
          style={{ transform: `scaleX(${progress})` }}
        />
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#336109] p-6 text-white"
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-4">
            <img
              src={officialLogo}
              alt={businessName}
              className="h-9 w-auto max-w-[220px] object-contain"
            />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/30"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-3 py-6" aria-label="Mobile menu">
            <Link href="/" className="font-display text-3xl text-white hover:text-[#b3d38e]">
              Home
            </Link>
            <Link href="/about" className="font-display text-3xl text-white hover:text-[#b3d38e]">
              About Us
            </Link>
            <Link href="/products" className="font-display text-3xl text-white hover:text-[#b3d38e]">
              Products
            </Link>
            <div className="ml-4 flex flex-col gap-2 border-l border-[#cf9b63] pl-4 text-sm text-[#f8f7f0]/82">
              <Link href="/products" className="hover:text-white">
                Window Blinds (Catalogue 1)
              </Link>
              <Link href="/products/decor-exterior" className="hover:text-white">
                Curtains, Decor &amp; Exterior (Catalogue 2)
              </Link>
            </div>
            <Link href="/services" className="font-display text-3xl text-white hover:text-[#b3d38e]">
              Services &amp; Specs
            </Link>
            <Link href="/gallery" className="font-display text-3xl text-white hover:text-[#b3d38e]">
              Gallery
            </Link>
            <Link href="/contact" className="font-display text-3xl text-white hover:text-[#b3d38e]">
              Contact
            </Link>
          </nav>

          <div className="border-t border-white/15 pt-5">
            {contactPerson || phoneDisplay ? (
              <p className="mb-3 text-xs uppercase tracking-[0.16em] text-[#b3d38e]">
                {[contactPerson, phoneDisplay].filter(Boolean).join(" · ")}
              </p>
            ) : null}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={telHref}
                className="flex items-center justify-center gap-2 rounded-sm border border-white/35 px-4 py-3 text-xs font-medium uppercase tracking-[0.14em]"
              >
                <Phone className="h-3.5 w-3.5" />
                Call Now
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-sm bg-[#cf9b63] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#1f2817]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
