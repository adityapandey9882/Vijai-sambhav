"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import GalleryLightbox from "@/components/cms/GalleryLightbox";
import { useEvents } from "@/hooks/useEvents";
import { formatDisplayDate, getEventImages, getEventsForCategory } from "@/utils/cms";

export default function EventCategoryPage() {
  const params = useParams<{ category: string }>();
  const { events } = useEvents();
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [activeImageIndexes, setActiveImageIndexes] = useState<Record<string, number>>({});
  const categoryEvents = useMemo(
    () => getEventsForCategory(events, params.category),
    [events, params.category],
  );
  const categoryLabel = categoryEvents[0]?.category ?? "Category";

  useEffect(() => {
    if (!categoryEvents.some((event) => getEventImages(event).length > 1)) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveImageIndexes((current) => {
        const next = { ...current };

        categoryEvents.forEach((event) => {
          const images = getEventImages(event);
          if (images.length <= 1) {
            next[event.id] = 0;
            return;
          }

          next[event.id] = ((current[event.id] ?? 0) + 1) % images.length;
        });

        return next;
      });
    }, 3000);

    return () => window.clearInterval(timer);
  }, [categoryEvents]);

  return (
    <div className="pt-[72px]">
      <section className="relative flex min-h-[40vh] items-center justify-center overflow-hidden bg-slate-900 py-10 sm:py-12">
        <div className="absolute inset-0">
          <Image
            src={categoryEvents[0] ? getEventImages(categoryEvents[0])[0] ?? "/education1.jpg" : "/education1.jpg"}
            alt={categoryLabel}
            fill
            unoptimized
            className="object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900/90" />
        </div>
        <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Link
            href="/events"
            className="group mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:mb-8"
          >
            <svg className="w-4 h-4 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            Back to All Events
          </Link>
          <div className="block">
            <span className="mb-6 inline-block rounded-full bg-primary/20 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-[#f8fafc] ring-1 ring-primary/50 backdrop-blur-sm">
              Event Category
            </span>
          </div>
          <h1 className="mb-5 text-[clamp(2rem,9vw,4.75rem)] font-black tracking-tight text-white sm:mb-6 sm:text-5xl md:text-6xl lg:text-7xl">
            {categoryLabel}
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg sm:text-xl">
            Explore all initiatives and remarkable moments grouped under {categoryLabel}.
          </p>
        </div>
      </section>

      <section className="min-h-[50vh] bg-slate-50 py-10 sm:py-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {categoryEvents.length > 0 ? (
            <div className="grid gap-6 lg:grid-cols-3">
              {categoryEvents.map((event) => {
                const images = getEventImages(event);
                const currentIndex = activeImageIndexes[event.id] ?? 0;
                const previewImage = images[currentIndex] ?? "/images/placeholder.jpg";
                const canRotate = images.length > 1;

                return (
                  <article key={event.id} className="group flex flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    <div className="relative h-64 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setActiveImage(previewImage)}
                        className="relative block h-full w-full"
                      >
                        <Image
                          src={previewImage}
                          alt={event.title}
                          fill
                          unoptimized
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      </button>

                      <div className="absolute top-4 left-4 z-10">
                        <span className="inline-flex rounded-full bg-white/95 px-3 py-1 font-bold text-slate-700 shadow-sm backdrop-blur-sm shadow-black/5 text-xs uppercase tracking-wider">
                          {event.type}
                        </span>
                      </div>

                      {canRotate ? (
                        <div className="absolute bottom-4 inset-x-0 flex justify-center gap-1.5 z-10">
                          {images.map((_, index) => (
                            <span
                              key={`${event.id}-category-dot-${index}`}
                              className={`h-1.5 rounded-full transition-all duration-300 ${
                                index === currentIndex ? "bg-white w-4" : "bg-white/50 w-1.5"
                              }`}
                            />
                          ))}
                        </div>
                      ) : null}
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <p className="flex items-center gap-2 text-sm font-bold text-primary mb-3">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        {formatDisplayDate(event.date)}
                      </p>
                      <h2 className="mb-3 text-2xl font-black tracking-tight text-slate-900 line-clamp-2">{event.title}</h2>
                      <p className="mb-6 text-base leading-relaxed text-slate-600 line-clamp-3 flex-1">{event.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-200 bg-white py-12 text-center shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">No events found</h3>
              <p className="mt-2 text-slate-600">We couldn&apos;t find any events under the category &quot;{categoryLabel}&quot;.</p>
            </div>
          )}
        </div>
      </section>

      <GalleryLightbox image={activeImage} onClose={() => setActiveImage(null)} />
    </div>
  );
}
