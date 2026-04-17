"use client";

import { BookOpen, Megaphone, Stethoscope } from "lucide-react";
import { useHomepageContent } from "@/hooks/useCmsContent";

const iconMap = {
  book: BookOpen,
  health: Stethoscope,
  megaphone: Megaphone,
};

export default function FocusAreas() {
  const { homepage } = useHomepageContent();

  return (
    <section id="focus-areas" className="relative overflow-hidden bg-slate-50 py-10">
      <div className="absolute right-0 top-0 h-96 w-96 -translate-y-20 translate-x-20 rounded-full bg-primary/5 blur-3xl" />
      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-10">
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
            Core Focus Areas
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            Where We Make a Difference
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Smaller, sharper focus cards that highlight our core areas of work.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {homepage.focusAreas.map((area) => {
            const Icon = iconMap[area.icon];

            return (
              <article
                key={area.id}
                className="group flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:flex-row sm:items-start sm:p-6"
              >
                <div className="w-fit rounded-xl bg-primary/10 p-3 text-primary transition group-hover:bg-primary group-hover:text-white sm:p-4">
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900">{area.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{area.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
