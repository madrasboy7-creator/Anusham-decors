import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryGalleryClient } from "@/components/public/CategoryGalleryClient";
import { PageHero } from "@/components/public/PageHero";
import { PublicShell } from "@/components/public/PublicShell";
import {
  getAllPublishedCategoriesBasic,
  getCategoryBySlug,
  getSiteSettings,
} from "@/lib/queries";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = await getCategoryBySlug(slug);
  if (!cat) {
    return { title: "Collection Not Found — Anusham Decors" };
  }
  return {
    title: `${cat.name} — Anusham Decors`,
    description:
      cat.description ||
      `Explore ${cat.name} from Anusham Decors with installation photographs and technical details.`,
    openGraph: {
      title: `${cat.name} — Anusham Decors`,
      description: cat.description || undefined,
      images: cat.cover_image_url ? [cat.cover_image_url] : undefined,
    },
  };
}

export default async function ProductCategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [category, allCategories, settings] = await Promise.all([
    getCategoryBySlug(slug),
    getAllPublishedCategoriesBasic(),
    getSiteSettings(),
  ]);

  if (!category) notFound();

  const items = category.products || [];
  const specs = Array.isArray(category.specifications)
    ? category.specifications
    : [];
  const parentHref =
    category.catalogue_page === 2 ? "/products/decor-exterior" : "/products";
  const parentLabel =
    category.catalogue_page === 2
      ? "Decor & Exterior"
      : "Window Blinds";

  const waHref = buildWhatsAppUrl(
    settings?.whatsapp_number,
    `Hello ${settings?.business_name || "Anusham Decors"}, I would like to enquire about ${category.name}.`
  );

  const others = allCategories
    .filter((c) => c.slug !== category.slug)
    .slice(0, 6);

  return (
    <PublicShell>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: parentLabel, href: parentHref },
          { label: category.name },
        ]}
        title={category.name}
        description={category.description}
        metaLabel="Design Gallery"
        metaValue={`${items.length} ${items.length === 1 ? "Photo" : "Photos"}`}
      />

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          {/* Overview + Specs + Enquiry */}
          <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
            <div>
              <h2 className="font-display text-3xl text-[#21231e]">
                Collection Gallery
              </h2>
              <p className="mt-1.5 mb-7 text-sm text-[#66655d]">
                Select any photograph to open the full-resolution lightbox view.
              </p>
              <CategoryGalleryClient
                items={items}
                categoryName={category.name}
                gridClass="grid-cols-2 sm:grid-cols-3"
              />
            </div>

            <aside className="space-y-6">
              {specs.length > 0 ? (
                <div className="rounded-sm border border-[#21231e]/12 bg-[#fcfaf6] p-6 md:p-7">
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#847763]">
                    Technical Specifications
                  </p>
                  <dl className="mt-4 divide-y divide-[#21231e]/10 text-sm">
                    {specs.map((spec) => (
                      <div key={spec.label} className="py-3 first:pt-0 last:pb-0">
                        <dt className="font-medium text-[#21231e]">
                          {spec.label}
                        </dt>
                        <dd className="mt-0.5 leading-relaxed text-[#5c5d55]">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}

              <div className="rounded-sm border border-[#21231e]/12 bg-[#ece4d7]/65 p-6 md:p-7">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#776a56]">
                  Enquire About This Collection
                </p>
                <h3 className="mt-2 font-display text-2xl text-[#21231e]">
                  {category.name}
                </h3>
                <p className="mt-2 text-sm text-[#5c5d55]">
                  Speak directly with {settings?.contact_person || "C. Mohan"} at{" "}
                  {settings?.phone_display || "+91-96294 44441"} or send an enquiry.
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <Link
                    href={`/contact?product=${encodeURIComponent(category.name)}`}
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#3f443a] px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#f6f2ea] transition hover:bg-[#262922]"
                  >
                    Send Enquiry
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#3f443a] px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#21231e] transition hover:bg-[#3f443a] hover:text-[#f6f2ea]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Enquiry
                  </a>
                  {category.related_service_slug ? (
                    <Link
                      href={`/services#${category.related_service_slug}`}
                      className="pt-1 text-center text-xs uppercase tracking-[0.15em] text-[#5c5d55] underline underline-offset-4 hover:text-[#21231e]"
                    >
                      View Full Service Specifications
                    </Link>
                  ) : null}
                </div>
              </div>
            </aside>
          </div>

          <div className="mt-16 border-t border-[#21231e]/12 pt-10">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="font-display text-3xl text-[#21231e]">
                More Collections
              </h2>
              <Link
                href={parentHref}
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-[#3f443a] hover:text-[#21231e]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to {parentLabel}
              </Link>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {others.map((other) => (
                <Link
                  key={other.id}
                  href={`/products/${other.slug}`}
                  className="rounded-sm border border-[#21231e]/15 bg-[#fcfaf6] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#21231e] transition hover:border-[#3f443a] hover:bg-[#3f443a] hover:text-[#f6f2ea]"
                >
                  {other.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
