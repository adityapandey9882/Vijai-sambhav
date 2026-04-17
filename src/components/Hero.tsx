"use client";

import { motion } from "framer-motion";
import { ArrowRight, HeartHandshake } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900 pt-16 sm:pt-20">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop"
          alt="Children smiling together, social impact"
          fill
          className="object-cover opacity-40 mix-blend-overlay"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto max-w-4xl space-y-6 sm:space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium tracking-wide text-white/90">
            <HeartHandshake className="w-4 h-4 text-primary" />
            <span>Empowering Communities Globally</span>
          </div>
          
          <h1 className="text-[clamp(1.8rem,8vw,4.75rem)] font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-7xl">
            Building a <span className="text-primary border-b-4 border-primary/40">Better</span> Tomorrow
          </h1>
          
          <p className="mx-auto max-w-2xl text-base font-light leading-relaxed text-slate-200 sm:text-lg md:text-2xl">
            We are a dedicated NGO working tirelessly for education, healthcare, and sustainable development in underprivileged communities.
          </p>
          
          <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row sm:gap-4 sm:pt-4">
            <button
              onClick={() => window.dispatchEvent(new CustomEvent("open-donation-modal"))}
              className="w-full rounded-full bg-primary px-8 py-3.5 text-base font-bold text-white transition-all duration-200 transform hover:-translate-y-1 hover:bg-primary-dark hover:shadow-primary/30 shadow-lg cursor-pointer sm:w-auto sm:py-4"
            >
              Donate Now
            </button>
            <Link
              href="/contact"
              className="group flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 py-3.5 text-base font-bold text-white backdrop-blur-sm transition-all duration-200 transform hover:-translate-y-1 hover:bg-white/20 sm:w-auto sm:py-4"
            >
              Join Us
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce sm:bottom-10">
        <Link href="#about" className="text-white/50 hover:text-white transition-colors">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
