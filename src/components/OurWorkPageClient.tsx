"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle, Megaphone, Stethoscope } from "lucide-react";
import CTA from "@/components/CTA";
import { useWork } from "@/hooks/useCmsContent";
import type { WorkCategory } from "@/types/cms";

const categoryThemes = [
  {
    icon: BookOpen,
    color: "bg-primary",
    lightColor: "bg-primary/10",
    textColor: "text-primary",
    tagline: "Unlocking potential through knowledge",
  },
  {
    icon: Stethoscope,
    color: "bg-primary",
    lightColor: "bg-primary/10",
    textColor: "text-primary",
    tagline: "Health is a right, not a privilege",
  },
  {
    icon: Megaphone,
    color: "bg-primary",
    lightColor: "bg-primary/10",
    textColor: "text-primary",
    tagline: "Informing, empowering, transforming",
  },
];

function getCategoryTheme(category: WorkCategory, index: number) {
  const title = category.title.toLowerCase();

  if (title.includes("health") || title.includes("medical")) {
    return categoryThemes[1];
  }

  if (title.includes("social") || title.includes("aware") || title.includes("community")) {
    return categoryThemes[2];
  }

  return categoryThemes[index % categoryThemes.length];
}

export default function OurWorkPageClient() {
  const { activeWork } = useWork();
  const heroImage = activeWork[0]?.items[0]?.image ?? "/education.jpg";

  return (
    <div className="pt-[72px]">
      <section className="relative overflow-hidden bg-slate-900 py-10 sm:py-12 lg:py-10">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage}
            alt="Our work"
            fill
            sizes="100vw"
            unoptimized
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
        </div>
        <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-bold uppercase tracking-[0.25em] text-primary">
            Our Work
          </span>
          <h1 className="mb-5 text-[clamp(1.9rem,8vw,4.75rem)] font-extrabold leading-tight text-white sm:mb-6 sm:text-5xl md:text-6xl lg:text-7xl">
            Programs That Drive Real Change
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl">
            Live programs from the admin panel, with active categories and items shown publicly.
          </p>
        </div>
      </section>

      {activeWork.length ? (
        activeWork.map((category, index) => {
          const theme = getCategoryTheme(category, index);
          const Icon = theme.icon;
          const isEven = index % 2 === 0;
          const primaryImage = category.items[0]?.image ?? "/social.jpg";

          return (
            <section
              key={category.id}
              className={`py-10 sm:py-12 lg:py-10 ${isEven ? "bg-white" : "bg-slate-50"}`}
            >
              <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div
                  className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-8 ${
                    !isEven ? "lg:grid-flow-dense" : ""
                  }`}
                >
                  <div className={`space-y-6 ${!isEven ? "lg:col-start-2" : ""}`}>
                    <div className="flex items-center gap-4">
                      <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${theme.lightColor}`}>
                        <Icon className={`h-7 w-7 ${theme.textColor}`} />
                      </div>
                      <span className={`text-sm font-bold uppercase tracking-widest ${theme.textColor}`}>
                        {theme.tagline}
                      </span>
                    </div>

                    <div>
                      <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                        {category.title}
                      </h2>
                      <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                        {category.description}
                      </p>
                    </div>

                    {category.items.length ? (
                      <div className="grid gap-4 sm:grid-cols-2">
                        {category.items.map((item) => (
                          <article key={item.id} className="border border-slate-100 bg-white p-4 shadow-sm">
                            <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-xl bg-slate-100">
                              <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                                unoptimized
                                className="object-cover"
                              />
                            </div>
                            <div className="flex items-start gap-3">
                              <CheckCircle className={`mt-0.5 h-5 w-5 shrink-0 ${theme.textColor}`} />
                              <div>
                                <h3 className="font-bold text-slate-900">{item.title}</h3>
                                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                                  {item.description}
                                </p>
                              </div>
                            </div>
                          </article>
                        ))}
                      </div>
                    ) : (
                      <p className="border border-dashed border-slate-200 bg-white px-4 py-5 text-sm text-slate-500">
                        No active work items are available in this category.
                      </p>
                    )}

                    <Link
                      href="/contact"
                      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-white shadow-md transition-opacity hover:opacity-90 ${theme.color}`}
                    >
                      Get Involved <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <div className={`relative ${!isEven ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-2xl">
                      <Image
                        src={primaryImage}
                        alt={category.title}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                    <div className={`absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-xl opacity-20 ${theme.color}`} />
                  </div>
                </div>
              </div>
            </section>
          );
        })
      ) : (
        <section className="bg-white py-12">
          <div className="container mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <div className="border border-dashed border-slate-200 bg-slate-50 px-6 py-12">
              <h2 className="text-2xl font-black text-slate-900">No active programs yet</h2>
              <p className="mt-3 text-slate-600">
                Add or activate programs from the admin Our Work page to show them here.
              </p>
            </div>
          </div>
        </section>
      )}

      <CTA />
    </div>
  );
}
