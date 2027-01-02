"use client";

import { Maximize2 } from "lucide-react";
import { useMemo, useState } from "react";
import type { ProductItem } from "@/lib/types";
import { LightboxModal, type LightboxImage } from "./LightboxModal";

export function CategoryGalleryClient({
  items,
  categoryName,
  gridClass = "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
}: {
  items: ProductItem[];
  categoryName: string;
  gridClass?: string;
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxImages: LightboxImage[] = useMemo(
    () =>
      items.map((item) => ({
        src: item.image_url,
        alt: item.image_alt,
        caption: item.caption || item.title,
        meta: categoryName,
      })),
    [items, categoryName]
  );

  if (items.length === 0) {
    return (
      <div className="rounded-sm border border-dashed border-[#21231e]/20 bg-[#fcfaf6] p-8 text-center text-sm text-[#66655d]">
        No photographs published in this category yet.
      </div>
    );
  }

  return (
    <>
      <div className={`grid gap-3 md:gap-4 ${gridClass}`}>
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-[#21231e]/10 bg-[#ece4d7] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3f443a]"
          >
            <img
              src={item.thumbnail_url || item.image_url}
              alt={item.image_alt}
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
            />
            <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#1a1c17]/75 via-transparent to-transparent p-3 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="line-clamp-1 pr-2 text-xs font-medium text-[#f6f2ea]">
                {item.title}
              </span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/35 bg-black/25 text-[#f6f2ea]">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </span>
          </button>
        ))}
      </div>

      <LightboxModal
        images={lightboxImages}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
