"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

type GalleryLightboxProps = {
  image?: string | null;
  images?: string[];
  index?: number | null;
  onIndexChange?: (index: number) => void;
  onClose: () => void;
};

export default function GalleryLightbox({
  image = null,
  images,
  index,
  onIndexChange,
  onClose,
}: GalleryLightboxProps) {
  const isOpen = typeof index === "number" || Boolean(image);
  const resolvedImages = useMemo(() => {
    if (images?.length) {
      return images;
    }

    return image ? [image] : [];
  }, [image, images]);

  const activeIndex = useMemo(() => {
    if (!resolvedImages.length) {
      return 0;
    }

    if (typeof index === "number") {
      return Math.min(Math.max(index, 0), resolvedImages.length - 1);
    }

    if (image) {
      const foundIndex = resolvedImages.indexOf(image);
      return foundIndex >= 0 ? foundIndex : 0;
    }

    return 0;
  }, [image, index, resolvedImages]);

  const activeImage = isOpen ? resolvedImages[activeIndex] ?? null : null;
  const hasMultipleImages = resolvedImages.length > 1;
  const touchStartXRef = useRef<number | null>(null);
  const lastWheelTimeRef = useRef(0);

  useLockBodyScroll(Boolean(activeImage));

  const navigate = useCallback((direction: "prev" | "next") => {
    if (!hasMultipleImages || !onIndexChange) {
      return;
    }

    const nextIndex =
      direction === "next"
        ? (activeIndex + 1) % resolvedImages.length
        : (activeIndex - 1 + resolvedImages.length) % resolvedImages.length;

    onIndexChange(nextIndex);
  }, [activeIndex, hasMultipleImages, onIndexChange, resolvedImages.length]);

  useEffect(() => {
    if (!hasMultipleImages) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        navigate("next");
      }
      if (event.key === "ArrowLeft") {
        navigate("prev");
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hasMultipleImages, navigate]);

  if (!activeImage) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-4">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image preview"
        className="fixed right-3 top-3 z-[110] inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-950 shadow-xl transition-colors hover:bg-slate-100 sm:right-5 sm:top-5 sm:h-12 sm:w-12"
      >
        <X className="h-5 w-5" />
      </button>

      {hasMultipleImages ? (
        <button
          type="button"
          onClick={() => navigate("prev")}
          aria-label="View previous image"
          className="fixed left-3 top-1/2 z-[110] inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-950 shadow-xl transition-colors hover:bg-slate-100 sm:left-5 sm:h-12 sm:w-12"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      ) : null}

      {hasMultipleImages ? (
        <button
          type="button"
          onClick={() => navigate("next")}
          aria-label="View next image"
          className="fixed right-3 top-1/2 z-[110] inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-950 shadow-xl transition-colors hover:bg-slate-100 sm:right-5 sm:h-12 sm:w-12"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      ) : null}

      <div
        className="relative h-[calc(100svh-6rem)] w-full max-w-5xl overflow-hidden rounded-xl sm:h-[80vh]"
        onTouchStart={(event) => {
          touchStartXRef.current = event.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          if (!hasMultipleImages || !touchStartXRef.current) {
            touchStartXRef.current = null;
            return;
          }

          const touchEndX = event.changedTouches[0]?.clientX ?? 0;
          const distance = touchStartXRef.current - touchEndX;

          if (Math.abs(distance) > 50) {
            navigate(distance > 0 ? "next" : "prev");
          }

          touchStartXRef.current = null;
        }}
        onWheel={(event) => {
          if (!hasMultipleImages) {
            return;
          }

          const now = Date.now();
          if (now - lastWheelTimeRef.current < 350) {
            return;
          }

          if (Math.abs(event.deltaY) < 12 && Math.abs(event.deltaX) < 12) {
            return;
          }

          lastWheelTimeRef.current = now;
          navigate(event.deltaY > 0 || event.deltaX > 0 ? "next" : "prev");
        }}
      >
        <Image src={activeImage} alt="Gallery preview" fill sizes="100vw" unoptimized className="object-contain" />
        {hasMultipleImages ? (
          <div className="absolute bottom-3 left-1/2 z-[110] -translate-x-1/2 rounded-full bg-slate-950/70 px-3 py-1 text-xs font-semibold text-white sm:bottom-4">
            {activeIndex + 1} / {resolvedImages.length}
          </div>
        ) : null}
      </div>
    </div>
  );
}
