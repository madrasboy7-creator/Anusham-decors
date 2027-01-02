"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
  meta?: string;
}

export function LightboxModal({
  images,
  index,
  onClose,
  onChangeIndex,
}: {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef(0);
  const isOpen = index !== null && images.length > 0;
  const current = isOpen ? images[index] : null;

  const step = useCallback(
    (delta: number) => {
      if (index === null || images.length === 0) return;
      onChangeIndex((index + delta + images.length) % images.length);
    },
    [images.length, index, onChangeIndex]
  );

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose, step]);

  if (!isOpen || !current || index === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#152706]/94 p-4 backdrop-blur-sm md:p-10"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.changedTouches[0].screenX;
      }}
      onTouchEnd={(e) => {
        const diff = e.changedTouches[0].screenX - touchStartX.current;
        if (Math.abs(diff) > 48) step(diff < 0 ? 1 : -1);
      }}
    >
      <button
        ref={closeBtnRef}
        type="button"
        onClick={onClose}
        aria-label="Close image preview"
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-[#f8f7f0] transition hover:bg-white/15 md:right-7 md:top-7"
      >
        <X className="h-5 w-5" />
      </button>

      {images.length > 1 ? (
        <>
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-[#f8f7f0] transition hover:bg-white/15 md:left-7"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-[#f8f7f0] transition hover:bg-white/15 md:right-7"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      ) : null}

      <figure className="flex max-h-[90vh] max-w-5xl flex-col items-center gap-4">
        <div className="relative overflow-hidden rounded-sm border border-white/10 bg-[#214006]">
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[76vh] w-auto max-w-[88vw] object-contain"
          />
        </div>
        <figcaption className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-sm text-[#f8f7f0]/90">
          <span className="font-display text-lg tracking-wide">
            {current.caption || current.alt}
          </span>
          {current.meta ? (
            <span className="text-xs uppercase tracking-[0.14em] text-[#f8f7f0]/60">
              {current.meta}
            </span>
          ) : null}
          <span className="text-xs tracking-[0.16em] text-[#f8f7f0]/60">
            {index + 1} / {images.length}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
