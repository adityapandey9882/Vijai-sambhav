"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useGallery } from "@/hooks/useGallery";
import { useHomepageContent } from "@/hooks/useCmsContent";
import GalleryLightbox from "@/components/cms/GalleryLightbox";
import { motion } from "framer-motion";

const containerVariant = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariant = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

export default function Gallery() {
  const { homepage } = useHomepageContent();
  const { gallery } = useGallery();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const preview = homepage.galleryPreviewIds
    .map((id) => gallery.find((item) => item.id === id))
    .filter((item): item is (typeof gallery)[number] => Boolean(item));

  const items = preview.length ? preview : gallery;
  const pageSize = 6;
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const safePage = Math.min(currentPage, totalPages - 1);

  const visibleItems = useMemo(() => {
    const start = safePage * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, safePage]);

  return (
    <section id="gallery" className="bg-white py-10 sm:py-12">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-primary" />
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Gallery</span>
            <span className="w-8 h-[2px] bg-primary" />
          </div>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight text-slate-900 leading-tight">
            Moments of Joy and Resilience
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600 max-w-2xl mx-auto">
            Gallery previews are selected in admin, and each image opens in a modal without hover overlays.
          </p>
        </motion.div>

        {items.length ? (
          <>
            <motion.div 
              variants={containerVariant}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3"
            >
              {visibleItems.map((item, index) => (
                <motion.button
                  variants={itemVariant}
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(safePage * pageSize + index)}
                  className="group overflow-hidden rounded-xl bg-slate-50 text-left shadow-sm hover:shadow-premium-hover transition-all duration-300"
                >
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={item.image}
                      alt="Gallery preview"
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-overlay" />
                  </div>
                </motion.button>
              ))}
            </motion.div>

            {items.length > pageSize ? (
              <div className="mt-8 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => setCurrentPage((prev) => Math.max(Math.min(prev, totalPages - 1) - 1, 0))}
                  disabled={safePage === 0}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-slate-200 px-8 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentPage((prev) => Math.min(Math.min(prev, totalPages - 1) + 1, totalPages - 1))}
                  disabled={safePage >= totalPages - 1}
                  className="btn-primary w-full sm:w-auto px-8"
                >
                  More Gallery
                  <ChevronRight className="h-4 w-4 ml-1" />
                </button>
              </div>
            ) : null}
          </>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center text-slate-500 font-medium">
            Add gallery images from admin to show homepage previews.
          </div>
        )}
      </div>

      <GalleryLightbox
        image={activeIndex !== null ? items[activeIndex]?.image ?? null : null}
        images={items.map((item) => item.image)}
        index={activeIndex}
        onIndexChange={setActiveIndex}
        onClose={() => setActiveIndex(null)}
      />
    </section>
  );
}
