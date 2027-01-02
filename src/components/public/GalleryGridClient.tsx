"use client";

import { Maximize2 } from "lucide-react";
import { useMemo, useState } from "react";
import type { GalleryItem } from "@/lib/types";
import { LightboxModal, type LightboxImage } from "./LightboxModal";

export function GalleryGridClient({
  items,
  showCategoryFilter = false,
  compactInitialCount,
  columnsClass = "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
  aspectClass = "aspect-[4/3]",
}: {
  items: GalleryItem[];
  showCategoryFilter?: boolean;
  compactInitialCount?: number;
  columnsClass?: string;
  aspectClass?: string;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [expanded, setExpanded] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    if (!showCategoryFilter) return [];
    const unique = Array.from(new Set(items.map((i) => i.category).filter(Boolean)));
    return ["All", ...unique];
  }, [items, showCategoryFilter]);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  const visibleItems =
    compactInitialCount && !expanded
      ? filtered.slice(0, compactInitialCount)
      : filtered;

  const lightboxImages: LightboxImage[] = useMemo(
    () =>
      filtered.map((item) => ({
        src: item.image_url,
        alt: item.image_alt,
        caption: item.caption || item.title,
        meta: item.category,
      })),
    [filtered]
  );

  if (items.length === 0) {
    return (
      <div className="rounded-sm border border-[#21231e]/10 bg-[#fcfaf6] p-12 text-center text-sm text-[#66655d]">
        No gallery photographs have been published yet.
      </div>
    );
  }

  return (
    <div>
      {showCategoryFilter && categories.length > 2 ? (
        <div
          className="mb-8 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter gallery by category"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`rounded-sm border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition ${
                  active
                    ? "border-[#3f443a] bg-[#3f443a] text-[#f6f2ea]"
                    : "border-[#21231e]/16 bg-[#fcfaf6] text-[#21231e] hover:border-[#3f443a]"
                }`}
              >
                {cat}
              </button>
            );
          })}
          <span className="ml-auto text-xs uppercase tracking-[0.16em] text-[#66655d]">
            {filtered.length} {filtered.length === 1 ? "Photo" : "Photos"}
          </span>
        </div>
      ) : null}

      <div className={`grid gap-3 md:gap-4 ${columnsClass}`}>
        {visibleItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className={`group relative ${aspectClass} overflow-hidden rounded-sm border border-[#21231e]/10 bg-[#e8dfd1] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3f443a]`}
          >
            <img
              src={item.image_url}
              alt={item.image_alt}
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
            />
            <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#1a1c17]/75 via-[#1a1c17]/15 to-transparent p-3.5 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="line-clamp-2 pr-2 text-xs font-medium text-[#f6f2ea]">
                {item.caption || item.title}
              </span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/35 bg-black/25 text-[#f6f2ea]">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </span>
          </button>
        ))}
      </div>

      {compactInitialCount && filtered.length > compactInitialCount ? (
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#21231e]/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-[#66655d]">
            Select any photograph to inspect it in full lightbox view with keyboard navigation.
          </p>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="rounded-sm border border-[#3f443a] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[#21231e] transition hover:bg-[#3f443a] hover:text-[#f6f2ea]"
          >
            {expanded
              ? "Show Fewer Photos"
              : `View All ${filtered.length} Photos`}
          </button>
        </div>
      ) : null}

      <LightboxModal
        images={lightboxImages}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
