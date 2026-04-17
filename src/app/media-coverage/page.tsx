"use client";

import Image from "next/image";
import { Calendar } from "lucide-react";
import CTA from "@/components/CTA";
import { useMedia } from "@/hooks/useCmsContent";
import { formatDisplayDate } from "@/utils/cms";

export default function MediaCoveragePage() {
  const { media } = useMedia();

  const heroImage = media[0]?.image ?? "/about.jpg";

  return (
    <div className="pt-[72px]">
      <section className="relative overflow-hidden bg-slate-900 py-10 sm:py-12 lg:py-10">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage}
            alt="Media Coverage Background"
            fill
            sizes="100vw"
            unoptimized
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/60 to-slate-950" />
        </div>
        <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-xl bg-primary/10 px-4 py-1 text-sm font-bold uppercase tracking-[0.25em] text-primary">
            In The News
          </span>
          <h1 className="mb-5 text-[clamp(1.9rem,8vw,4.75rem)] font-extrabold leading-tight tracking-tighter text-white sm:mb-6 sm:text-5xl md:text-6xl lg:text-7xl">
            Media Coverage
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl">
            Explore verified mentions, articles, and media stories about our foundation&apos;s work.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-10 sm:py-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {media.length ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {media.map((item) => (
                <article
                  key={item.id}
                  className="group overflow-hidden rounded-xl border border-slate-100 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
                >
                  <div className="relative h-52 overflow-hidden sm:h-60">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      unoptimized
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="space-y-4 p-5 sm:p-8">
                    <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.15em] text-slate-400">
                      <span className="text-primary">{item.source}</span>
                      <span className="h-1 w-1 rounded-full bg-slate-300" />
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDisplayDate(item.date)}
                      </span>
                    </div>

                    <h3 className="line-clamp-2 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="line-clamp-3 text-sm leading-relaxed text-slate-500">{item.content}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <Calendar className="mx-auto mb-4 h-12 w-12 text-slate-300" />
              <p className="text-sm font-medium text-slate-500">
                No media coverage available yet.
              </p>
            </div>
          )}
        </div>
      </section>

      <CTA />
    </div>
  );
}
