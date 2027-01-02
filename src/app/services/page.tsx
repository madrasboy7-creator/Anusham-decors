import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/public/PageHero";
import { PublicShell } from "@/components/public/PublicShell";
import { RevealOnScroll } from "@/components/public/RevealOnScroll";
import { buildPageMetadata } from "@/lib/metadata";
import { getServices } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/services", {
    title: "Services & Specifications — Anusham Decors",
    description:
      "Detailed specifications and descriptions for all 18 Anusham Decors offerings including Vertical, Roller, Bamboo, Wooden Venetian, Triple Shade, Zebra, Roman, Monsoon Blinds, Curtains, Wallpaper, Mosquito Nets, Awnings, Flooring, Carpet and Upholstery.",
    image: "/images/big/ts3.jpg",
  });
}

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <PublicShell>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        title="Services & Specifications"
        description={`Descriptions and technical specifications across ${services.length} interior and exterior product offerings by Anusham Decors.`}
        metaLabel="Full Portfolio"
        metaValue={`${services.length} Offerings`}
      />

      {/* Quick Jump Index */}
      <section className="border-b border-[#21231e]/10 bg-[#fcfaf6] py-10">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#847763]">
            Quick Jump Index
          </p>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((svc) => (
              <a
                key={svc.id}
                href={`#${svc.slug}`}
                className="flex items-center justify-between rounded-sm border border-[#21231e]/10 bg-[#f6f2ea] px-4 py-2.5 text-sm text-[#21231e] transition hover:border-[#3f443a] hover:bg-[#3f443a] hover:text-[#f6f2ea]"
              >
                <span className="truncate pr-2">
                  {svc.short_title || svc.title}
                </span>
                <span className="text-xs opacity-60">{svc.number_label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* All Service Offerings */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1380px] divide-y divide-[#21231e]/12 px-5 md:px-10">
          {services.map((svc, idx) => {
            const isAlt = idx % 2 === 1;
            const specs = Array.isArray(svc.specifications)
              ? svc.specifications
              : [];
            const photoHref = svc.related_category_slug
              ? `/products/${svc.related_category_slug}`
              : null;
            const enquiryName = svc.enquiry_product_name || svc.title;

            return (
              <article
                key={svc.id}
                id={svc.slug}
                className="scroll-mt-28 py-12 first:pt-4"
              >
                <RevealOnScroll>
                  <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                    <div className={isAlt ? "lg:order-2" : ""}>
                      <div className="overflow-hidden rounded-sm border border-[#21231e]/10 bg-[#ece4d7]">
                        <div className="aspect-[16/10] overflow-hidden">
                          <img
                            src={svc.image_url || "/images/service/s1.jpg"}
                            alt={svc.image_alt || svc.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>
                    </div>

                    <div className={isAlt ? "lg:order-1" : ""}>
                      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#847763]">
                        Service {svc.number_label}
                      </p>
                      <h2 className="mt-1.5 font-display text-3xl font-normal text-[#21231e] sm:text-4xl">
                        {svc.title}
                      </h2>
                      <p className="mt-4 text-sm leading-[1.78] text-[#4b4c45] md:text-base">
                        {svc.description}
                      </p>
                      {svc.additional_note ? (
                        <p className="mt-3 text-sm leading-[1.75] text-[#66655d]">
                          {svc.additional_note}
                        </p>
                      ) : null}

                      {specs.length > 0 ? (
                        <dl className="mt-5 divide-y divide-[#21231e]/10 rounded-sm border border-[#21231e]/10 bg-[#fcfaf6] px-4 py-1 text-sm">
                          {specs.map((spec) => (
                            <div
                              key={spec.label}
                              className="grid gap-1 py-2.5 sm:grid-cols-[150px_1fr] sm:gap-3"
                            >
                              <dt className="font-medium text-[#21231e]">
                                {spec.label}
                              </dt>
                              <dd className="text-[#5c5d55]">{spec.value}</dd>
                            </div>
                          ))}
                        </dl>
                      ) : null}

                      <div className="mt-6 flex flex-wrap items-center gap-4">
                        <Link
                          href={`/contact?product=${encodeURIComponent(enquiryName)}`}
                          className="inline-flex items-center gap-2 rounded-sm border border-[#3f443a] px-5 py-2.5 text-[0.72rem] font-medium uppercase tracking-[0.15em] text-[#21231e] transition hover:bg-[#3f443a] hover:text-[#f6f2ea]"
                        >
                          Enquire About {svc.short_title || svc.title}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        {photoHref ? (
                          <Link
                            href={photoHref}
                            className="editorial-link text-[#21231e]"
                          >
                            View Photos
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              </article>
            );
          })}
        </div>
      </section>
    </PublicShell>
  );
}
