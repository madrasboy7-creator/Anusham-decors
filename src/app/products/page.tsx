import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CategoryGalleryClient } from "@/components/public/CategoryGalleryClient";
import { PageHero } from "@/components/public/PageHero";
import { PublicShell } from "@/components/public/PublicShell";
import { buildPageMetadata } from "@/lib/metadata";
import { getCategoriesWithProducts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/products", {
    title: "Products — Window Blinds Catalogue | Anusham Decors",
    description:
      "Explore Anusham Decors' window blinds catalogue: Vertical Blinds, Roller Blinds, Wooden Roller & Bamboo Blinds, Wooden Venetian, Zebra, Cellular and Triple Shade Blinds.",
    image: "/images/big/v1.jpg",
  });
}

export default async function ProductsPage() {
  const categories = await getCategoriesWithProducts(1);

  return (
    <PublicShell>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products — Window Blinds" },
        ]}
        title="Window Blinds Catalogue"
        description="Vertical Blinds, Roller Blinds, Wooden Roller & Bamboo Blinds, Wooden Venetian Blinds, Zebra Blinds, Cellular Blinds and Triple Shade Blinds."
        metaLabel="Catalogue Page 1 of 2"
        metaValue={`${categories.length} Categories`}
      />

      {/* Sticky Quick Jump Bar */}
      <div className="sticky top-[77px] z-20 border-b border-[#21231e]/10 bg-[#f6f2ea]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1380px] items-center gap-2 overflow-x-auto px-5 py-3 md:px-10">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.slug}`}
              className="shrink-0 rounded-sm border border-[#21231e]/15 bg-[#fcfaf6] px-3.5 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.13em] text-[#32342d] transition hover:border-[#3f443a] hover:bg-[#3f443a] hover:text-[#f6f2ea]"
            >
              {cat.short_name || cat.name}
            </a>
          ))}
          <Link
            href="/products/decor-exterior"
            className="shrink-0 rounded-sm border border-dashed border-[#3f443a]/50 px-3.5 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.13em] text-[#3f443a] transition hover:bg-[#3f443a] hover:text-[#f6f2ea]"
          >
            Page 2: Decor &amp; Exterior →
          </Link>
        </div>
      </div>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1380px] divide-y divide-[#21231e]/12 px-5 md:px-10">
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
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#847763]">
                      Category {String(idx + 1).padStart(2, "0")} · {items.length}{" "}
                      {items.length === 1 ? "Photo" : "Photos"}
                    </p>
                    <h2 className="mt-1.5 font-display text-3xl font-normal text-[#21231e] sm:text-4xl">
                      <Link
                        href={`/products/${cat.slug}`}
                        className="transition hover:text-[#3f443a]"
                      >
                        {cat.name}
                      </Link>
                    </h2>
                    {cat.description ? (
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5c5d55] md:text-base">
                        {cat.description}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-3">
                    <Link
                      href={`/products/${cat.slug}`}
                      className="editorial-link text-[#21231e]"
                    >
                      Details
                    </Link>
                    {cat.related_service_slug ? (
                      <Link
                        href={`/services#${cat.related_service_slug}`}
                        className="editorial-link text-[#66655d]"
                      >
                        Specs
                      </Link>
                    ) : null}
                    <Link
                      href={`/contact?product=${encodeURIComponent(cat.name)}`}
                      className="rounded-sm border border-[#3f443a] px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.15em] text-[#21231e] transition hover:bg-[#3f443a] hover:text-[#f6f2ea]"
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
            <p className="text-xs uppercase tracking-[0.16em] text-[#66655d]">
              Showing Page 1 of 2 · Window Blinds ({categories.length} Categories)
            </p>
            <Link
              href="/products/decor-exterior"
              className="inline-flex items-center gap-2 rounded-sm bg-[#3f443a] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#f6f2ea] transition hover:bg-[#262922]"
            >
              Next: Curtains, Decor &amp; Exterior
              <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      </section>
    </PublicShell>
  );
}
