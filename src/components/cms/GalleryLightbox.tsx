"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

type GalleryLightboxProps = {
  image: string | null;
  onClose: () => void;
};

export default function GalleryLightbox({ image, onClose }: GalleryLightboxProps) {
  useLockBodyScroll(Boolean(image));

  if (!image) {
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
      <div className="relative h-[calc(100svh-6rem)] w-full max-w-5xl overflow-hidden rounded-xl sm:h-[80vh]">
        <Image src={image} alt="Gallery preview" fill sizes="100vw" unoptimized className="object-contain" />
      </div>
    </div>
  );
}
