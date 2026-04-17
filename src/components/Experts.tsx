"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTeam } from "@/hooks/useTeam";

export default function Experts() {
  const { team } = useTeam();
  const railRef = useRef<HTMLDivElement | null>(null);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const [canScrollBack, setCanScrollBack] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const previousShowAllRef = useRef(false);

  const activeExperts = team.filter((member) => member.isActive);
  const hasMoreExperts = activeExperts.length > 4;
  const visibleExperts = showAll || !hasMoreExperts ? activeExperts : activeExperts.slice(0, 4);

  useEffect(() => {
    const wasExpanded = previousShowAllRef.current;
    previousShowAllRef.current = showAll;

    if (!wasExpanded || showAll) {
      return undefined;
    }

    const frame = window.requestAnimationFrame(() => {
      toggleButtonRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [showAll]);

  const updateControls = useCallback(() => {
    const rail = railRef.current;

    if (!rail) {
      setCanScrollBack(false);
      setCanScrollForward(false);
      return;
    }

    setCanScrollBack(rail.scrollLeft > 4);
    setCanScrollForward(rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) {
      return undefined;
    }

    const handleScroll = () => updateControls();
    const frame = window.requestAnimationFrame(handleScroll);
    rail.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      rail.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [activeExperts.length, updateControls]);

  function scrollExperts(direction: "back" | "forward") {
    const rail = railRef.current;
    if (!rail) {
      return;
    }

    const distance = Math.max(rail.clientWidth * 0.8, 300);
    rail.scrollBy({
      left: direction === "forward" ? distance : -distance,
      behavior: "smooth",
    });
  }

  function renderExpertCard(
    expert: (typeof team)[number],
    mode: "grid" | "rail",
  ) {
    const cardClass =
      mode === "rail"
        ? "group flex-none w-[calc((100%_-_3rem)/3)] min-w-[calc((100%_-_3rem)/3)] snap-start overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl"
        : "group flex h-full flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl";

    return (
      <article key={expert.id} className={cardClass}>
        <div className="relative aspect-[4/3] overflow-hidden bg-[#edf2f2]">
          <Image
            src={expert.image}
            alt={expert.name}
            fill
            sizes="(min-width: 1536px) 340px, (min-width: 1280px) 320px, (min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
            {expert.name}
          </h3>
          <p className="mt-2 text-sm font-bold uppercase tracking-[0.2em] text-primary">
            {expert.role}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 line-clamp-3">
            {expert.bio}
          </p>

          <div className="mt-auto flex items-center justify-end border-t border-slate-100 pt-6">
            <Link
              href={`/team/${expert.id}`}
              className="inline-flex items-center text-sm font-bold text-primary transition-colors hover:text-primary-dark"
            >
              Know more
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <section className="bg-[#f8f9fa] py-8 sm:py-10">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-8 max-w-3xl text-center lg:mb-8">
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
            Meet Our Experts
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            People Behind the Work
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            This section updates instantly whenever experts are changed from the admin panel.
          </p>
        </div>

        {activeExperts.length ? (
          <>
            <div className="lg:hidden">
              <div className="grid gap-6 sm:grid-cols-2">
                {visibleExperts.map((expert) => renderExpertCard(expert, "grid"))}
              </div>

              {hasMoreExperts ? (
                <div className="mt-8 flex justify-center">
                  <button
                    ref={toggleButtonRef}
                    type="button"
                    onClick={() => setShowAll((current) => !current)}
                    className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-primary hover:text-primary sm:w-auto"
                  >
                    {showAll ? "Show Less" : "View All"}
                  </button>
                </div>
              ) : null}
            </div>

            <div className="hidden lg:block">
              <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl">
                  <p className="text-sm leading-relaxed text-slate-600">
                    Scroll through the full expert list on larger screens.
                  </p>
                </div>

                <div className="flex items-center justify-center gap-2 lg:justify-end">
                  <button
                    type="button"
                    onClick={() => scrollExperts("back")}
                    disabled={!canScrollBack}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Scroll experts back"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollExperts("forward")}
                    disabled={!canScrollForward}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Scroll experts forward"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div
                ref={railRef}
                className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scroll-px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-6"
              >
                {activeExperts.map((expert) => renderExpertCard(expert, "rail"))}
              </div>
            </div>
          </>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
            No active experts available right now.
          </div>
        )}
      </div>
    </section>
  );
}
