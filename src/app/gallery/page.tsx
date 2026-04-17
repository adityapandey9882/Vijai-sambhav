"use client";

import { useState } from "react";
import Image from "next/image";
import CTA from "@/components/CTA";
import GalleryLightbox from "@/components/cms/GalleryLightbox";
import { useGallery } from "@/hooks/useGallery";

export default function GalleryPage() {
  const { gallery } = useGallery();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="pt-[72px]">
      <section className="relative overflow-hidden bg-slate-900 py-10 sm:py-12 lg:py-10">
        <div className="absolute inset-0">
          <Image
            src={gallery[0]?.image ?? "/gallery3.jpg"}
            alt="Gallery hero"
            fill
            sizes="100vw"
            unoptimized
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
        </div>
        <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-xl bg-primary/10 px-4 py-1 text-sm font-bold uppercase tracking-[0.25em] text-primary">
            Gallery
          </span>
          <h1 className="mt-5 text-[clamp(1.9rem,8vw,4.75rem)] font-black tracking-tight text-white sm:mt-6 sm:text-5xl md:text-6xl lg:text-7xl">
            Moments of Impact
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl">
            Every image here is pulled from the live gallery collection.
          </p>
        </div>
      </section>

      <section className="bg-white py-10 sm:py-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((image, index) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className="relative h-64 overflow-hidden rounded-xl sm:h-72 lg:h-80"
              >
                <Image
                  src={image.image}
                  alt="Gallery image"
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  unoptimized
                  className="object-cover transition hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      <GalleryLightbox
        image={activeIndex !== null ? gallery[activeIndex]?.image ?? null : null}
        images={gallery.map((item) => item.image)}
        index={activeIndex}
        onIndexChange={setActiveIndex}
        onClose={() => setActiveIndex(null)}
      />
      <CTA />
    </div>
  );
}
