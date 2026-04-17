"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useHomepageContent } from "@/hooks/useCmsContent";
import { useEvents } from "@/hooks/useEvents";
import { formatDisplayDate, getEventPrimaryImage } from "@/utils/cms";

export default function HeroSlider() {
  const { homepage } = useHomepageContent();
  const { events } = useEvents();
  const [current, setCurrent] = useState(0);
  const [isEventFeedPaused, setIsEventFeedPaused] = useState(false);

  const slides = homepage.sliderImages;
  const latestEvents = useMemo(() => {
    const selected = homepage.heroEventIds
      .map((id) => events.find((event) => event.id === id))
      .filter((event): event is (typeof events)[number] => Boolean(event));

    return (selected.length ? selected : events).slice(0, 4);
  }, [events, homepage.heroEventIds]);

  useEffect(() => {
    if (!slides.length) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 7000); // Slower, more elegant transitions

    return () => window.clearInterval(timer);
  }, [slides.length]);

  if (!slides.length) {
    return null;
  }

  const slide = slides[current];

  return (
    <section className="relative min-h-[calc(100svh-4.5rem)] overflow-hidden bg-[#0f172a] pt-16 sm:min-h-[700px] sm:pt-24 lg:min-h-[800px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority
            sizes="100vw"
            unoptimized
            className="object-cover opacity-50 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="container relative z-10 mx-auto grid min-h-[calc(100svh-4.5rem)] max-w-7xl items-center gap-6 px-4 pb-10 pt-8 sm:min-h-[700px] sm:gap-8 sm:px-6 sm:pb-14 sm:pt-14 lg:min-h-[800px] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-8 lg:px-8 lg:pt-0">
        
        {/* Text Content */}
        <div className="flex flex-col justify-center text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="mb-4 sm:mb-6 inline-flex w-fit mx-auto lg:mx-0 items-center rounded-full border border-white/20 glass px-5 py-2 text-[11px] font-bold uppercase tracking-widest text-white/90">
              <span className="w-2 h-2 rounded-full bg-primary-light mr-2 animate-pulse"></span>
              {slide.tag}
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-4xl text-[clamp(2.2rem,6vw,5rem)] font-extrabold leading-[1.1] tracking-tight text-white mb-6 lg:mb-8 text-balance"
          >
            {slide.title}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mx-auto max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl lg:mx-0 mb-4 text-balance"
          >
            {homepage.heroHeading}
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base lg:mx-0 font-light"
          >
            {slide.subtitle}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <Link href={slide.link} className="btn-primary group">
              Explore More
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/contact" className="glass hover:bg-white/10 text-white rounded-full px-8 py-3.5 text-sm font-semibold transition-all duration-300 inline-flex items-center justify-center shadow-premium">
              Join Us
            </Link>
          </motion.div>
        </div>

        {/* Side Panel - Latest Events */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="hidden flex-col justify-center lg:flex lg:pl-10"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/60">Upcoming Events</h3>
            <Link href="/events" className="text-xs font-bold text-primary-light hover:text-white transition-colors flex items-center">
              View All <ChevronRight className="w-3 h-3 ml-1" />
            </Link>
          </div>

          <div
            className="relative h-[420px] overflow-hidden rounded-xl border border-white/10 p-2 shadow-2xl glass-dark"
            onMouseEnter={() => setIsEventFeedPaused(true)}
            onMouseLeave={() => setIsEventFeedPaused(false)}
            onFocusCapture={() => setIsEventFeedPaused(true)}
            onBlurCapture={() => setIsEventFeedPaused(false)}
          >
            <div
              style={{
                "--marquee-dist": `-${(latestEvents.length || 1) * 104}px`,
                "--marquee-duration": `${Math.max(latestEvents.length, 1) * 5}s`,
                animationPlayState: isEventFeedPaused ? "paused" : "running",
              } as React.CSSProperties}
              className="flex animate-vertical-marquee flex-col gap-3 p-2"
            >
              {[...latestEvents, ...latestEvents].map((event, idx) => (
                <Link
                  key={`${event.id}-${idx}`}
                  href="/events"
                  className="group flex flex-col gap-3 rounded-xl border border-white/5 bg-white/5 p-4 transition-all hover:bg-white/10 hover:border-white/20 hover-lift"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg shadow-inner">
                      <Image
                        src={getEventPrimaryImage(event)}
                        alt={event.title}
                        fill
                        sizes="56px"
                        unoptimized
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="flex flex-col min-w-0 flex-1">
                      <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-primary-light flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-light"></span>
                        {formatDisplayDate(event.date)}
                      </div>
                      <h4 className="truncate text-sm font-bold text-white mb-0.5 group-hover:text-primary-light transition-colors">
                        {event.title}
                      </h4>
                      <p className="line-clamp-1 text-xs text-slate-400">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}

              {latestEvents.length === 0 && (
                <div className="py-12 text-center">
                  <p className="text-sm text-slate-400">No active events to display.</p>
                </div>
              )}
            </div>
            
            {/* Fade overlays for the running feed */}
            <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-[#0f172a] to-transparent pointer-events-none rounded-t-2xl"></div>
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#0f172a] to-transparent pointer-events-none rounded-b-2xl"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
