import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CategoryGalleryClient } from "@/components/public/CategoryGalleryClient";
import { PageHero } from "@/components/public/PageHero";
import { PublicShell } from "@/components/public/PublicShell";
import { buildPageMetadata } from "@/lib/metadata";
import { getCategoriesWithProducts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/products/decor-exterior", {
    title: "Products — Curtains, Decor & Exterior | Anusham Decors",
    description:
      "Browse Curtains, Wallpaper, Roman Blinds, Mosquito Nets, PVC & Monsoon Blinds, Wooden & Vinyl Flooring, Custom Awnings, Sun Control Film and Sofa Upholstery by Anusham Decors.",
    image: "/images/big/rnb4.jpg",
  });
}

export default async function ProductsDecorExteriorPage() {
  const categories = await getCategoriesWithProducts(2);

  return (
    <PublicShell>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Decor & Exterior" },
        ]}
        title="Curtains, Decor & Exterior"
        description="Curtains, Wallpaper, Roman Blinds, Mosquito Net, PVC Exterior & Monsoon Blinds, Wooden & Vinyl Flooring, Custom Made Awnings, Sun Control Film & Frosted Sticker, and Sofa Upholstery."
        metaLabel="Catalogue Page 2 of 2"
        metaValue={`${categories.length} Categories`}
      />

      {/* Sticky Quick Jump Bar */}
      <div className="sticky top-[77px] z-20 border-b border-[#1f2817]/10 bg-[#f8f7f0]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1380px] items-center gap-2 overflow-x-auto px-5 py-3 md:px-10">
          <Link
            href="/products"
            className="shrink-0 rounded-sm border border-dashed border-[#326009]/50 px-3.5 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.13em] text-[#326009] transition hover:bg-[#326009] hover:text-[#f8f7f0]"
          >
            ← Page 1: Blinds
          </Link>
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.slug}`}
              className="shrink-0 rounded-sm border border-[#1f2817]/15 bg-[#ffffff] px-3.5 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.13em] text-[#1f2817] transition hover:border-[#326009] hover:bg-[#326009] hover:text-[#f8f7f0]"
            >
              {cat.short_name || cat.name}
            </a>
          ))}
        </div>
      </div>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1380px] divide-y divide-[#1f2817]/12 px-5 md:px-10">
          {categories.map((cat, idx) => {
            const items = cat.products || [];
            return (
              <article
                key={cat.id}
                id={cat.slug}
                className="scroll-mt-36 py-12 first:pt-4"
              >
                <div className="mb-7 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                  <div className="max-w-3xl">
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#4c6a24]">
                      Category {String(idx + 1).padStart(2, "0")} · {items.length}{" "}
                      {items.length === 1 ? "Photo" : "Photos"}
                    </p>
                    <h2 className="mt-1.5 font-display text-3xl font-normal text-[#1f2817] sm:text-4xl">
                      <Link
                        href={`/products/${cat.slug}`}
                        className="transition hover:text-[#326009]"
                      >
                        {cat.name}
                      </Link>
                    </h2>
                    {cat.description ? (
                      <p className="mt-2.5 text-sm leading-relaxed text-[#56614a] md:text-base">
                        {cat.description}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-3">
                    <Link
                      href={`/products/${cat.slug}`}
                      className="editorial-link text-[#1f2817]"
                    >
                      Details
                    </Link>
                    {cat.related_service_slug ? (
                      <Link
                        href={`/services#${cat.related_service_slug}`}
                        className="editorial-link text-[#56614a]"
                      >
                        Specs
                      </Link>
                    ) : null}
                    <Link
                      href={`/contact?product=${encodeURIComponent(cat.name)}`}
                      className="rounded-sm border border-[#326009] px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.15em] text-[#1f2817] transition hover:bg-[#326009] hover:text-[#f8f7f0]"
                    >
                      Enquire
                    </Link>
                  </div>
                </div>

                <CategoryGalleryClient items={items} categoryName={cat.name} />
              </article>
            );
          })}

          <nav
            aria-label="Catalogue pagination"
            className="flex flex-col items-start justify-between gap-4 pt-12 sm:flex-row sm:items-center"
          >
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-sm border border-[#326009] px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#1f2817] transition hover:bg-[#326009] hover:text-[#f8f7f0]"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous: Window Blinds
            </Link>
            <p className="text-xs uppercase tracking-[0.16em] text-[#56614a]">
              Showing Page 2 of 2 · Decor &amp; Exterior
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-sm bg-[#326009] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#f8f7f0] transition hover:bg-[#4c6a24]"
            >
              All 18 Specifications
              <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      </section>
    </PublicShell>
  );
}
