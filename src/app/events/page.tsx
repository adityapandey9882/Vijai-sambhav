"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/CTA";
import GalleryLightbox from "@/components/cms/GalleryLightbox";
import { useEvents } from "@/hooks/useEvents";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import {
  formatDisplayDate,
  getEventImages,
  getEventPrimaryImage,
} from "@/utils/cms";

export default function EventsPage() {
  const { events } = useEvents();
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [activeImageIndexes, setActiveImageIndexes] = useState<Record<string, number>>({});
  const [activeTab, setActiveTab] = useState<"upcoming" | "past">("upcoming");
  const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(null);
  useLockBodyScroll(Boolean(selectedEvent));

  const todayStart = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return today.getTime();
  }, []);

  const [upcomingEvents, pastEvents] = useMemo(() => {
    const upcoming: typeof events = [];
    const past: typeof events = [];

    events.forEach((event) => {
      const eventTime = new Date(event.date).getTime();
      if (!Number.isNaN(eventTime)) {
        if (eventTime >= todayStart) {
          upcoming.push(event);
        } else {
          past.push(event);
        }
        return;
      }

      if (event.type === "upcoming") {
        upcoming.push(event);
      } else {
        past.push(event);
      }
    });

    upcoming.sort((firstEvent, secondEvent) => {
      const firstTime = new Date(firstEvent.date).getTime();
      const secondTime = new Date(secondEvent.date).getTime();
      return firstTime - secondTime;
    });

    past.sort((firstEvent, secondEvent) => {
      const firstTime = new Date(firstEvent.date).getTime();
      const secondTime = new Date(secondEvent.date).getTime();
      return secondTime - firstTime;
    });

    return [upcoming, past];
  }, [events, todayStart]);


  useEffect(() => {
    if (!events.some((event) => getEventImages(event).length > 1)) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveImageIndexes((current) => {
        const next = { ...current };

        events.forEach((event) => {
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
  }, [events]);

  return (
    <div className="pt-[72px]">
      <section className="relative flex min-h-[40vh] items-center justify-center overflow-hidden bg-slate-900 py-10 sm:py-12">
        <div className="absolute inset-0">
          <Image
            src={upcomingEvents[0] ? getEventPrimaryImage(upcomingEvents[0]) : "/education1.jpg"}
            alt="Events"
            fill
            unoptimized
            className="object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900/90" />
        </div>
        <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="mb-5 inline-block rounded-full bg-primary/20 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-[#f8fafc] ring-1 ring-primary/50 backdrop-blur-sm sm:mb-6 sm:text-sm">
            Events & Activities
          </span>
          <h1 className="mb-5 text-[clamp(2rem,9vw,4.75rem)] font-black tracking-tight text-white sm:mb-6 sm:text-5xl md:text-6xl lg:text-7xl">
            Join Our Mission
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl">
            Discover our upcoming activities and explore past moments where we made a collective impact.
          </p>
        </div>
      </section>

      <section className="min-h-[50vh] bg-white py-10 sm:py-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="mb-10 flex justify-center sm:mb-10">
            <div className="flex w-full flex-col gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm sm:w-auto sm:flex-row sm:flex-nowrap">
              <button 
                onClick={() => setActiveTab("upcoming")} 
                className={`w-full rounded-xl px-5 py-2.5 text-sm font-bold transition-all sm:w-auto ${activeTab === "upcoming" ? "bg-primary text-white shadow-md" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`}
              >
                Upcoming Events ({upcomingEvents.length})
              </button>
              <button 
                onClick={() => setActiveTab("past")} 
                className={`w-full rounded-xl px-5 py-2.5 text-sm font-bold transition-all sm:w-auto ${activeTab === "past" ? "bg-primary text-white shadow-md" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`}
              >
                Past Events Archive
              </button>
            </div>
          </div>

          {activeTab === "upcoming" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="mb-8 flex flex-col justify-between gap-5 border-b border-slate-100 pb-6 lg:mb-8 lg:flex-row lg:items-end lg:gap-6 lg:pb-6">
                <div>
                  <h2 className="text-[clamp(1.75rem,7vw,3.25rem)] font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">Upcoming Events</h2>
                  <p className="mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">Mark your calendars! Join us in our upcoming initiatives and help us drive meaningful change.</p>
                </div>
              </div>
              
              {upcomingEvents.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((event) => {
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
                    
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex rounded-full bg-white/95 px-3 py-1 font-bold text-primary shadow-sm backdrop-blur-sm shadow-black/5 text-sm">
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
                  <div className="flex flex-1 flex-col p-5 sm:p-8">
                    <p className="flex items-center gap-2 text-sm font-bold text-primary mb-3">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      {formatDisplayDate(event.date)}
                    </p>
                    <h3 className="mb-3 text-xl font-black tracking-tight text-slate-900 line-clamp-2 sm:text-2xl">{event.title}</h3>
                    <p className="mb-6 text-base leading-relaxed text-slate-600 line-clamp-3 flex-1">{event.description}</p>
                    <div className="mt-auto flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                      <Link href="/contact" className="inline-flex w-full items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary-dark sm:w-auto">
                        Join Us
                      </Link>
                      <button
                        type="button"
                        onClick={() => setSelectedEvent(event)}
                        className="group/link inline-flex w-full items-center justify-center gap-2 text-sm font-bold text-slate-700 transition-colors hover:text-primary sm:w-auto"
                      >
                        View Details
                        <svg className="w-4 h-4 transition-transform group-hover/link:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 py-12 text-center">
                  <h3 className="text-xl font-bold text-slate-900">No upcoming events</h3>
                  <p className="mt-2 text-slate-600">Check out our past events below or subscribe to our newsletter for updates.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === "past" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-10">
                <h2 className="text-[clamp(1.75rem,7vw,3.25rem)] font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">Past Events Archive</h2>
                <p className="mt-4 text-base text-slate-600 sm:text-lg">Explore moments from our previous initiatives organized by category.</p>
              </div>
              <div className="mt-8">
              {pastEvents.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {pastEvents.map((event) => {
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
                            <span className="inline-flex rounded-full bg-white/95 px-3 py-1 font-bold text-primary shadow-sm backdrop-blur-sm shadow-black/5 text-sm">
                              {event.category}
                            </span>
                          </div>

                          {canRotate ? (
                            <div className="absolute bottom-4 inset-x-0 flex justify-center gap-1.5 z-10">
                              {images.map((_, index) => (
                                <span
                                  key={`${event.id}-past-dot-${index}`}
                                  className={`h-1.5 rounded-full transition-all duration-300 ${
                                    index === currentIndex ? "bg-white w-4" : "bg-white/50 w-1.5"
                                  }`}
                                />
                              ))}
                            </div>
                          ) : null}
                        </div>
                        <div className="flex flex-1 flex-col p-5 sm:p-8">
                          <p className="flex items-center gap-2 text-sm font-bold text-primary mb-3">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            {formatDisplayDate(event.date)}
                          </p>
                          <h3 className="mb-3 text-xl font-black tracking-tight text-slate-900 line-clamp-2 sm:text-2xl">{event.title}</h3>
                          <p className="mb-6 text-base leading-relaxed text-slate-600 line-clamp-3 flex-1">{event.description}</p>
                          <div className="mt-auto flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-end">
                            <button
                              type="button"
                              onClick={() => setSelectedEvent(event)}
                              className="group/link inline-flex w-full items-center justify-center gap-2 text-sm font-bold text-slate-700 transition-colors hover:text-primary sm:w-auto"
                            >
                              View Details
                              <svg className="w-4 h-4 transition-transform group-hover/link:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 py-12 text-center">
                  <h3 className="text-xl font-bold text-slate-900">No past events yet</h3>
                </div>
              )}
              </div>
            </div>
          )}
        </div>
      </section>

      <GalleryLightbox image={activeImage} onClose={() => setActiveImage(null)} />
      
      {selectedEvent && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 p-3 backdrop-blur-sm sm:p-4 animate-in fade-in duration-300">
          <div className="relative w-full max-w-2xl max-h-[calc(100svh-1.5rem)] overflow-y-auto rounded-xl bg-white shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="sticky top-0 right-0 z-10 flex justify-end p-4">
              <button 
                onClick={() => setSelectedEvent(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/80 p-2 text-slate-600 shadow-sm backdrop-blur transition-all hover:bg-slate-100"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="px-5 pb-8 pt-2 sm:px-8 sm:pb-10">
              <div className="mb-8 flex flex-col gap-6 lg:flex-row">
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl shadow-sm lg:w-1/3">
                  <Image 
                    src={getEventPrimaryImage(selectedEvent)}
                    alt={selectedEvent.title}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <span className="inline-flex w-fit rounded-full bg-primary/10 px-3 py-1 font-bold text-primary text-xs uppercase tracking-wider mb-3">
                    {selectedEvent.category}
                  </span>
                  <h3 className="mb-3 text-2xl font-black leading-tight text-slate-900 sm:text-3xl">
                    {selectedEvent.title}
                  </h3>
                  <div className="space-y-2">
                    <p className="flex items-center gap-2 text-sm font-bold text-slate-500">
                      <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      {formatDisplayDate(selectedEvent.date)}
                    </p>
                    <p className="flex items-center gap-2 text-sm font-bold text-slate-500">
                      <svg className="w-5 h-5 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      <span className="line-clamp-1">{selectedEvent.location || "Vijai Sambhav Foundation HQ"}</span>
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="border-t border-slate-100 pt-6">
                <h4 className="text-lg font-bold text-slate-900 mb-3">About The Event</h4>
                <p className="text-slate-600 leading-relaxed">
                  {selectedEvent.description}
                </p>
              </div>

              {selectedEvent.type === "upcoming" && (
                <div className="mt-8 flex justify-center sm:justify-end">
                  <Link 
                    href="/contact" 
                    onClick={() => setSelectedEvent(null)}
                    className="inline-flex w-full items-center justify-center rounded-xl bg-primary px-8 py-3 text-sm font-bold text-white transition-all hover:bg-primary-dark hover:scale-105 shadow-md hover:shadow-xl sm:w-auto"
                  >
                    Join Us Now
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <CTA />
    </div>
  );
}
