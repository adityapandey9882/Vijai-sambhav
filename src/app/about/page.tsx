import type { Metadata } from "next";
import Image from "next/image";
import { Target, Lightbulb, Heart, Users, Award, Globe } from "lucide-react";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "About Us | Vijai Sambhav Foundation",
  description: "Learn about the Vijai Sambhav Foundation â€” our story, mission, vision, and the team driving change.",
};

const values = [
  { icon: Heart, title: "Compassion", desc: "We lead with empathy, treating every individual with dignity and respect." },
  { icon: Users, title: "Community First", desc: "All decisions center on the needs and voices of the communities we serve." },
  { icon: Award, title: "Accountability", desc: "We hold ourselves to the highest standards of transparency and integrity." },
  { icon: Globe, title: "Sustainability", desc: "We build programs that outlast our involvement, creating lasting change." },
];

const milestones = [
  { year: "2022", title: "Foundation Established", desc: "Vijai Sambhav Foundation was registered as a non-profit in New Delhi." },
  { year: "2023", title: "First 1,000 Lives Impacted", desc: "Launched our flagship education drive reaching 1,000 children in rural Rajasthan." },
  { year: "2024", title: "Healthcare Program Launch", desc: "Inaugurated free medical camps across 5 districts, serving over 8,000 families." },
  { year: "2025", title: "National Recognition", desc: "Received the National Excellence in Social Work award and expanded to 3 new states." },
  { year: "2026", title: "25,000+ Beneficiaries", desc: "Crossed a milestone of 25,000 lives impacted across education, health, and social programs." },
];

export default function AboutPage() {
  return (
    <div className="pt-[72px]">
      <section className="relative overflow-hidden bg-slate-900 py-10 sm:py-12 lg:py-10">
        <div className="absolute inset-0 z-0">
          <Image
            src="/about.jpg"
            alt="NGO team in the field"
            fill
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10 text-center">
          <span className="inline-block text-primary font-bold tracking-widest uppercase text-sm mb-4 bg-primary/10 px-4 py-1 rounded-xl">About Us</span>
          <h1 className="mb-5 text-[clamp(1.9rem,8vw,4.75rem)] font-extrabold leading-tight text-white sm:mb-6 sm:text-5xl md:text-6xl lg:text-7xl">Our Story &amp; Purpose</h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl">
            From a small idea born in 2022, we have grown into a movement â€” driven by compassion, guided by integrity.
          </p>
        </div>
      </section>

      <section className="bg-white py-10 sm:py-12 lg:py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-8">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Who We Are</h2>
              <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                Vijai Sambhav Foundation is a registered non-profit organization dedicated to empowering India&apos;s most underserved communities through sustainable, high-impact programs in education, healthcare, and social awareness.
              </p>
              <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                Founded in 2022 by a group of passionate professionals from medicine, education, and social work, we believe that access to opportunity is a fundamental human right â€” not a privilege.
              </p>
              <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2 sm:gap-6">
                {[["25k+", "Lives Impacted"], ["120+", "Campaigns"], ["500+", "Volunteers"], ["3", "States Covered"]].map(([stat, label]) => (
                  <div key={label} className="rounded-xl border border-slate-100 bg-slate-50 p-5 sm:p-6">
                    <div className="mb-1 text-2xl font-black text-primary sm:text-3xl">{stat}</div>
                    <div className="text-sm text-slate-600 font-medium">{label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src="/about1.jpg"
                  alt="Team working together"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover rounded-xl"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-full h-full bg-primary/10 rounded-xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-10 sm:py-12 lg:py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="mb-10 text-center sm:mb-10">
            <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl">Mission &amp; Vision</h2>
            <p className="mx-auto max-w-2xl text-base text-slate-600 sm:text-lg">The twin pillars that guide every decision we make.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg sm:p-10">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <h3 className="mb-4 text-2xl font-bold text-slate-900">Our Mission</h3>
              <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                To deliver high-impact, grassroots programs that support children and families in need â€” ensuring every individual has access to quality education, proper healthcare, and the knowledge to advocate for themselves and their community.
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg sm:p-10">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Lightbulb className="w-7 h-7 text-primary" />
              </div>
              <h3 className="mb-4 text-2xl font-bold text-slate-900">Our Vision</h3>
              <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                A world where every individual, regardless of their socioeconomic background, has equitable access to the resources, opportunities, and support systems needed to reach their full human potential and live with dignity.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 sm:py-12 lg:py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="mb-10 text-center sm:mb-10">
            <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl">Our Core Values</h2>
            <p className="mx-auto max-w-2xl text-base text-slate-600 sm:text-lg">The principles that define how we work and who we are.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="group text-center p-8 rounded-xl border border-slate-100 hover:border-primary/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="w-16 h-16 bg-primary/5 group-hover:bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6 transition-colors">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-10 sm:py-12 lg:py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="mb-10 text-center sm:mb-10">
            <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl">Our Journey</h2>
            <p className="text-lg text-slate-600">From a vision to a movement — key milestones over the years.</p>
          </div>
          <div className="relative">
            <div className="absolute bottom-0 left-5 top-0 w-0.5 bg-slate-200 sm:left-8" />
            <div className="space-y-6 sm:space-y-8">
              {milestones.map((m, i) => (
                <div key={i} className="relative flex gap-4 sm:gap-6">
                  <div className="z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-[10px] font-bold text-white shadow-lg sm:h-16 sm:w-16 sm:rounded-xl sm:text-xs">
                    {m.year}
                  </div>
                  <div className="flex-1 rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{m.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
