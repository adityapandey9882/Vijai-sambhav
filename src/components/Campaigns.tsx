"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ArrowRight, MapPin, X } from "lucide-react";
import GalleryLightbox from "@/components/cms/GalleryLightbox";
import { useEvents } from "@/hooks/useEvents";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { formatDisplayDate, getEventImages, getEventPrimaryImage } from "@/utils/cms";
import { isValidImage } from "@/utils/validateImage";
import type { Event } from "@/types/cms";
import { motion, AnimatePresence } from "framer-motion";

const HOMEPAGE_EVENT_CARDS = 3;

export default function Campaigns() {
  const { allEvents } = useEvents();
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [activeImageIndexes, setActiveImageIndexes] = useState<Record<string, number>>({});
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  useLockBodyScroll(Boolean(selectedEvent));

  const todayStart = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return today.getTime();
  }, []);

  const items = useMemo(
    () =>
      allEvents
        .filter((event) => {
          if (event.type !== "upcoming" || !event.isActive) {
            return false;
          }

          const eventTime = new Date(event.date).getTime();
          if (Number.isNaN(eventTime)) {
            return false;
          }

          return eventTime >= todayStart;
        })
        .sort((firstEvent, secondEvent) => {
          const firstTime = new Date(firstEvent.date).getTime();
          const secondTime = new Date(secondEvent.date).getTime();
          return firstTime - secondTime;
        })
        .slice(0, HOMEPAGE_EVENT_CARDS),
    [allEvents, todayStart],
  );

  useEffect(() => {
    if (!items.some((event) => getEventImages(event).length > 1)) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveImageIndexes((current) => {
        const next = { ...current };

        items.forEach((event) => {
          const images = getEventImages(event);
          if (images.length <= 1) {
            next[event.id] = 0;
            return;
          }

          next[event.id] = ((current[event.id] ?? 0) + 1) % images.length;
        });

        return next;
      });
    }, 4000);

    return () => window.clearInterval(timer);
  }, [items]);

  return (
    <section id="campaigns" className="bg-neutral-light py-10 sm:py-12 relative">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-[2px] bg-primary" />
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Upcoming Events</span>
            </div>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Join the Next Wave of Community Action
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Upcoming events are managed from the admin panel and separated automatically from past activities.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/events"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-8 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:border-slate-300 shadow-sm w-full lg:w-auto"
            >
              View All Events
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>

        {items.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((event, i) => {
              const images = getEventImages(event);
              const currentIndex = activeImageIndexes[event.id] ?? 0;
              const previewImage = images[currentIndex] ?? "/images/placeholder.jpg";
              const imageSrc = isValidImage(previewImage) ? previewImage : "/images/placeholder.jpg";
              const canRotate = images.length > 1;

              return (
                <motion.article 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  key={event.id} 
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-premium hover:shadow-premium-hover transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="relative h-64 overflow-hidden rounded-t-xl">
                    <button
                      type="button"
                      onClick={() => setActiveImage(imageSrc)}
                      className="relative block h-full w-full"
                    >
                      <Image
                        src={imageSrc}
                        alt={event.title}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        unoptimized
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </button>

                    <div className="absolute top-4 left-4 z-10">
                      <span className="inline-flex items-center rounded-full bg-white/95 px-4 py-1.5 font-bold text-primary shadow-sm backdrop-blur-sm text-xs tracking-wider uppercase">
                        {event.category}
                      </span>
                    </div>

                    {canRotate ? (
                      <div className="absolute bottom-4 inset-x-0 flex justify-center gap-1.5 z-10">
                        {images.map((_, index) => (
                          <span
                            key={`${event.id}-upcoming-dot-${index}`}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              index === currentIndex ? "bg-white w-4" : "bg-white/50 w-1.5"
                            }`}
                          />
                        ))}
                      </div>
                    ) : null}
                  </div>
                  
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-3">
                      <CalendarDays className="h-4 w-4" />
                      {formatDisplayDate(event.date)}
                    </p>
                    <h3 className="mb-3 text-2xl font-black tracking-tight text-slate-900 line-clamp-2 leading-snug group-hover:text-primary transition-colors">{event.title}</h3>
                    <p className="mb-6 text-base leading-relaxed text-slate-600 line-clamp-3 flex-1">{event.description}</p>
                    <div className="mt-auto flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <Link href="/contact" className="btn-primary w-full sm:w-auto px-6 py-2.5">
                        Join Us
                      </Link>
                      <button
                        type="button"
                        onClick={() => setSelectedEvent(event)}
                        className="group/link inline-flex w-full items-center justify-center gap-2 text-sm font-bold text-slate-700 transition-colors hover:text-primary sm:w-auto sm:justify-end"
                      >
                        View Details
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center text-slate-500 font-medium">
            No upcoming events available right now.
          </div>
        )}
      </div>

      <GalleryLightbox image={activeImage} onClose={() => setActiveImage(null)} />

      <AnimatePresence>
        {selectedEvent && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center bg-slate-900/60 p-3 backdrop-blur-sm sm:p-4 z-[100]"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl max-h-[calc(100svh-2rem)] overflow-y-auto rounded-xl bg-white shadow-2xl"
            >
              <div className="sticky top-0 right-0 z-10 flex justify-end p-4">
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/80 p-2 text-slate-600 shadow-sm backdrop-blur transition-all hover:bg-slate-100 hover:text-slate-900 mx-1"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="px-6 pb-10 pt-2 sm:px-10 sm:pb-12">
                <div className="mb-10 flex flex-col gap-6 lg:flex-row items-center">
                  <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl shadow-sm lg:w-[45%]">
                    <Image
                      src={getEventPrimaryImage(selectedEvent)}
                      alt={selectedEvent.title}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <span className="inline-flex w-fit rounded-full bg-primary-light/50 px-4 py-1.5 font-bold text-primary text-xs uppercase tracking-wider mb-4">
                      {selectedEvent.category}
                    </span>
                    <h3 className="text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold text-slate-900 leading-tight mb-4">
                      {selectedEvent.title}
                    </h3>
                    <div className="space-y-3 bg-slate-50 p-5 rounded-xl border border-slate-100">
                      <p className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                        <CalendarDays className="w-5 h-5 text-primary" />
                        {formatDisplayDate(selectedEvent.date)}
                      </p>
                      <p className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                        <MapPin className="w-5 h-5 text-primary shrink-0" />
                        <span className="line-clamp-1">{selectedEvent.location || "Vijai Sambhav Foundation HQ"}</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-8">
                  <h4 className="text-xl font-extrabold text-slate-900 mb-4">About The Event</h4>
                  <p className="text-slate-600 leading-relaxed text-lg">
                    {selectedEvent.description}
                  </p>
                </div>

                <div className="mt-10 flex justify-center sm:justify-end">
                  <Link
                    href="/contact"
                    onClick={() => setSelectedEvent(null)}
                    className="btn-primary w-full sm:w-auto px-10 py-4 text-base"
                  >
                    Join Us Now
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
