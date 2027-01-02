"use client";

import { ChevronDown, Menu, MessageCircle, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface SiteHeaderProps {
  businessName: string;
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
  establishedYear,
  associatedBrand,
  contactPerson,
  phoneDisplay,
  phoneRaw,
  whatsappNumber,
  transparentOnTop = false,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [dropdownPath, setDropdownPath] = useState<string | null>(null);
  const mobileOpen = mobileMenuPath === pathname;
  const dropdownOpen = dropdownPath === pathname;
  const setMobileOpen = (open: boolean) => setMobileMenuPath(open ? pathname : null);
  const setDropdownOpen = (open: boolean) => setDropdownPath(open ? pathname : null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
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

  const useLightText = transparentOnTop && !scrolled;
  const monogram = (businessName || "A").trim().charAt(0).toUpperCase();
  const metaParts = [
    establishedYear ? `Est. ${establishedYear}` : null,
    associatedBrand || null,
  ].filter(Boolean);
  const telHref = phoneRaw ? `tel:${phoneRaw}` : "tel:+919629444441";
  const waHref = buildWhatsAppUrl(
    whatsappNumber,
    `Hello ${businessName}, I would like to enquire about your window coverings.`
  );

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          useLightText
            ? "bg-gradient-to-b from-[#1a1c17]/75 to-transparent text-[#f6f2ea]"
            : "border-b border-[#21231e]/10 bg-[#f6f2ea]/92 text-[#21231e] shadow-[0_6px_30px_rgba(33,35,30,0.05)] backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1380px] items-center justify-between gap-4 px-5 md:px-10">
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9d8e78]"
            aria-label={`${businessName} Home`}
          >
            <span
              aria-hidden="true"
              className={`flex h-10 w-10 items-center justify-center rounded-sm border font-display text-2xl font-medium transition ${
                useLightText
                  ? "border-[#f6f2ea]/45 bg-[#f6f2ea]/10 text-[#f6f2ea]"
                  : "border-[#3f443a]/30 bg-[#3f443a] text-[#f6f2ea]"
              }`}
            >
              {monogram}
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-[1.32rem] font-medium tracking-[0.02em]">
                {businessName}
              </span>
              {metaParts.length > 0 ? (
                <span
                  className={`text-[0.68rem] uppercase tracking-[0.16em] ${
                    useLightText ? "text-[#f6f2ea]/75" : "text-[#66655d]"
                  }`}
                >
                  {metaParts.join(" · ")}
                </span>
              ) : null}
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            <Link
              href="/"
              className={`text-[0.8rem] uppercase tracking-[0.15em] transition ${
                isActive("/")
                  ? useLightText
                    ? "text-white font-semibold"
                    : "text-[#21231e] font-semibold"
                  : useLightText
                    ? "text-[#f6f2ea]/82 hover:text-white"
                    : "text-[#66655d] hover:text-[#21231e]"
              }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`text-[0.8rem] uppercase tracking-[0.15em] transition ${
                isActive("/about")
                  ? useLightText
                    ? "text-white font-semibold"
                    : "text-[#21231e] font-semibold"
                  : useLightText
                    ? "text-[#f6f2ea]/82 hover:text-white"
                    : "text-[#66655d] hover:text-[#21231e]"
              }`}
            >
              About
            </Link>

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
                className={`inline-flex items-center gap-1 text-[0.8rem] uppercase tracking-[0.15em] transition ${
                  isActive("/products")
                    ? useLightText
                      ? "text-white font-semibold"
                      : "text-[#21231e] font-semibold"
                    : useLightText
                      ? "text-[#f6f2ea]/82 hover:text-white"
                      : "text-[#66655d] hover:text-[#21231e]"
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
                  <div className="overflow-hidden rounded-sm border border-[#21231e]/12 bg-[#fcfaf6] p-2 text-[#21231e] shadow-[0_24px_60px_rgba(33,35,30,0.16)]">
                    <Link
                      href="/products"
                      role="menuitem"
                      className="block rounded-sm px-3.5 py-3 transition hover:bg-[#ece4d7]/70"
                    >
                      <p className="font-display text-lg font-medium leading-tight">
                        Window Blinds
                      </p>
                      <p className="mt-0.5 text-xs text-[#66655d]">
                        Vertical, Roller, Wooden, Zebra, Cellular &amp; Triple Shade
                      </p>
                    </Link>
                    <Link
                      href="/products/decor-exterior"
                      role="menuitem"
                      className="block rounded-sm px-3.5 py-3 transition hover:bg-[#ece4d7]/70"
                    >
                      <p className="font-display text-lg font-medium leading-tight">
                        Curtains, Decor &amp; Exterior
                      </p>
                      <p className="mt-0.5 text-xs text-[#66655d]">
                        Curtains, Wallpaper, Roman, Monsoon, Flooring &amp; Awnings
                      </p>
                    </Link>
                    <div className="my-1.5 h-px bg-[#21231e]/10" />
                    <Link
                      href="/services"
                      role="menuitem"
                      className="block rounded-sm px-3.5 py-2.5 transition hover:bg-[#ece4d7]/70"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#3f443a]">
                        All 18 Specifications →
                      </p>
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>

            <Link
              href="/services"
              className={`text-[0.8rem] uppercase tracking-[0.15em] transition ${
                isActive("/services")
                  ? useLightText
                    ? "text-white font-semibold"
                    : "text-[#21231e] font-semibold"
                  : useLightText
                    ? "text-[#f6f2ea]/82 hover:text-white"
                    : "text-[#66655d] hover:text-[#21231e]"
              }`}
            >
              Services
            </Link>

            <Link
              href="/gallery"
              className={`text-[0.8rem] uppercase tracking-[0.15em] transition ${
                isActive("/gallery")
                  ? useLightText
                    ? "text-white font-semibold"
                    : "text-[#21231e] font-semibold"
                  : useLightText
                    ? "text-[#f6f2ea]/82 hover:text-white"
                    : "text-[#66655d] hover:text-[#21231e]"
              }`}
            >
              Gallery
            </Link>

            <Link
              href="/contact"
              className={`text-[0.8rem] uppercase tracking-[0.15em] transition ${
                isActive("/contact")
                  ? useLightText
                    ? "text-white font-semibold"
                    : "text-[#21231e] font-semibold"
                  : useLightText
                    ? "text-[#f6f2ea]/82 hover:text-white"
                    : "text-[#66655d] hover:text-[#21231e]"
              }`}
            >
              Contact
            </Link>
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            {phoneDisplay ? (
              <a
                href={telHref}
                aria-label={`Call ${contactPerson || businessName} at ${phoneDisplay}`}
                className={`inline-flex items-center gap-2 text-xs font-medium tracking-[0.06em] transition ${
                  useLightText
                    ? "text-[#f6f2ea]/90 hover:text-white"
                    : "text-[#3f443a] hover:text-[#21231e]"
                }`}
              >
                <Phone className="h-3.5 w-3.5" />
                {phoneDisplay}
              </a>
            ) : null}

            <Link
              href="/contact"
              className={`rounded-sm px-5 py-2.5 text-[0.74rem] font-medium uppercase tracking-[0.16em] transition ${
                useLightText
                  ? "border border-[#f6f2ea]/60 bg-[#f6f2ea]/10 text-[#f6f2ea] backdrop-blur-sm hover:bg-[#f6f2ea] hover:text-[#21231e]"
                  : "bg-[#3f443a] text-[#f6f2ea] hover:bg-[#262922]"
              }`}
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
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-current/25 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        {/* Hairline scroll progress */}
        <div
          aria-hidden="true"
          className="h-[1.5px] w-full origin-left bg-[#9d8e78]/70 transition-transform duration-150"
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
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#1e211c] p-6 text-[#f6f2ea]"
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-4">
            <span className="font-display text-2xl">{businessName}</span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/25"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-3 py-6" aria-label="Mobile menu">
            <Link
              href="/"
              className="font-display text-3xl text-[#f6f2ea] transition hover:text-[#d9cbb7]"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="font-display text-3xl text-[#f6f2ea] transition hover:text-[#d9cbb7]"
            >
              About Us
            </Link>
            <Link
              href="/products"
              className="font-display text-3xl text-[#f6f2ea] transition hover:text-[#d9cbb7]"
            >
              Products
            </Link>
            <div className="ml-4 flex flex-col gap-2 border-l border-white/20 pl-4 text-sm text-[#f6f2ea]/75">
              <Link href="/products" className="hover:text-white">
                Window Blinds (Catalogue 1)
              </Link>
              <Link href="/products/decor-exterior" className="hover:text-white">
                Curtains, Decor &amp; Exterior (Catalogue 2)
              </Link>
            </div>
            <Link
              href="/services"
              className="font-display text-3xl text-[#f6f2ea] transition hover:text-[#d9cbb7]"
            >
              Services &amp; Specs
            </Link>
            <Link
              href="/gallery"
              className="font-display text-3xl text-[#f6f2ea] transition hover:text-[#d9cbb7]"
            >
              Gallery
            </Link>
            <Link
              href="/contact"
              className="font-display text-3xl text-[#f6f2ea] transition hover:text-[#d9cbb7]"
            >
              Contact
            </Link>
          </nav>

          <div className="border-t border-white/15 pt-5">
            {contactPerson || phoneDisplay ? (
              <p className="mb-3 text-xs uppercase tracking-[0.16em] text-[#f6f2ea]/70">
                {[contactPerson, phoneDisplay].filter(Boolean).join(" · ")}
              </p>
            ) : null}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={telHref}
                className="flex items-center justify-center gap-2 rounded-sm border border-white/30 px-4 py-3 text-xs font-medium uppercase tracking-[0.14em]"
              >
                <Phone className="h-3.5 w-3.5" />
                Call Now
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-sm bg-[#f6f2ea] px-4 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#21231e]"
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
