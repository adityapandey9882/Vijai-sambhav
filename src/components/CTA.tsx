"use client";

import { Heart, HandHelping, Sparkles } from "lucide-react";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-white py-10">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary via-primary-dark to-slate-900 shadow-2xl shadow-primary/20">

          {/* Decorative blobs */}
          <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/5 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/5 blur-2xl" />
          <div className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />

          {/* Dot-grid texture */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="relative z-10 px-6 py-8 text-center sm:px-10 sm:py-12 md:px-16">

            {/* Badge */}
            <span className="mb-5 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-white/90 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-primary-light" />
              Make An Impact Today
            </span>

            {/* Heading */}
            <h2 className="mx-auto max-w-3xl text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
              Join Us in Building a{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-primary-light">Better Tomorrow</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 rounded-full bg-primary/20 blur-sm" />
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              Whether you donate, volunteer, or simply spread the word — every action
              creates a ripple of change across communities that need it most.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-donation-modal"))}
                className="group flex w-full items-center justify-center gap-2.5 rounded-xl bg-white px-8 py-3.5 text-sm font-black text-primary shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-white/20 sm:w-auto sm:px-10"
              >
                <Heart className="h-5 w-5 fill-primary/20 transition-transform group-hover:scale-110" />
                Donate Now
              </button>
              <Link
                href="/contact"
                className="group flex w-full items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-8 py-3.5 text-sm font-black text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 sm:w-auto sm:px-10"
              >
                <HandHelping className="h-5 w-5 transition-transform group-hover:scale-110" />
                Become a Volunteer
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
