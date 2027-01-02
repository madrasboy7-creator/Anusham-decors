import type { Metadata } from "next";
import { getSeoMetadata, getSiteSettings } from "@/lib/queries";

export async function buildPageMetadata(
  pagePath: string,
  fallback: { title: string; description: string; image?: string }
): Promise<Metadata> {
  const [seo, settings] = await Promise.all([
    getSeoMetadata(pagePath),
    getSiteSettings(),
  ]);

  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
    "https://anusham-decors.vercel.app";

  const title = seo?.title || fallback.title;
  const description = seo?.description || fallback.description;
  const ogTitle = seo?.og_title || title;
  const ogDescription = seo?.og_description || description;
  const ogImage = seo?.og_image_url || fallback.image || "/images/big/ts2.jpg";
  const canonical = seo?.canonical_path || pagePath;

  return {
    title,
    description,
    alternates: {
      canonical: canonical.startsWith("http")
        ? canonical
        : `${baseUrl}${canonical}`,
    },
    robots: seo?.robots_index === false ? { index: false, follow: false } : undefined,
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      type: "website",
      siteName: settings?.business_name || "Anusham Decors",
      images: [
        ogImage.startsWith("http") ? ogImage : `${baseUrl}${ogImage}`,
      ],
    },
  };
}
