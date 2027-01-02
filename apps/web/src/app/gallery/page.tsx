import type { Metadata } from "next";
import Link from "next/link";
import { GalleryGridClient } from "@/components/public/GalleryGridClient";
import { PageHero } from "@/components/public/PageHero";
import { PublicShell } from "@/components/public/PublicShell";
import { buildPageMetadata } from "@/lib/metadata";
import { getGalleryItems } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/gallery", {
    title: "Project Gallery — Anusham Decors",
    description:
      "Browse project installation photographs from Anusham Decors across residential, commercial and hospitality spaces.",
    image: "/images/gallery/g10.jpg",
  });
}

export default async function GalleryPage() {
  const items = await getGalleryItems("project_gallery");

  return (
    <PublicShell>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
        title="Project Gallery"
        description="Installation photographs across residential, commercial and hospitality spaces. Select any image for full-screen lightbox view."
        metaLabel="Portfolio Archive"
        metaValue={`${items.length} Photos`}
      />

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <GalleryGridClient
            items={items}
            showCategoryFilter
            columnsClass="grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          />

          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#1f2817]/12 pt-10">
            <p className="text-sm text-[#56614a]">
              Looking for a specific window covering or interior installation?
            </p>
            <Link
              href="/contact"
              className="rounded-sm bg-[#326009] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#f8f7f0] transition hover:bg-[#4c6a24]"
            >
              Send an Enquiry
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
