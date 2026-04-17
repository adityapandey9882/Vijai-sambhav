"use client";

import Image from "next/image";
import { Lightbulb, Target } from "lucide-react";
import { useAboutContent, useHomepageContent } from "@/hooks/useCmsContent";
import { motion } from "framer-motion";

export default function About() {
  const { homepage } = useHomepageContent();
  const { about } = useAboutContent();

  return (
    <section id="about" className="relative bg-neutral-light py-10 sm:py-12 overflow-hidden">
      {/* Decorative backdrop */}
      <div className="absolute top-0 right-0 -m-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 -m-32 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl" />

      <div className="container relative mx-auto grid max-w-7xl gap-8 px-4 sm:gap-8 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8 items-center">
        
        {/* Left Image Side */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl shadow-premium-hover border border-white">
            <Image
              src={homepage.aboutImage}
              alt={homepage.aboutHeading}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent opacity-60" />
          </div>
          
          {/* Floating Accent Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="absolute -bottom-10 -right-6 lg:-right-12 glass rounded-xl p-6 shadow-premium max-w-[240px]"
          >
            <div className="text-primary font-black text-4xl mb-1">10+</div>
            <div className="text-slate-700 font-semibold text-sm leading-snug">Years of Empowering Communities</div>
          </motion.div>
        </motion.div>

        {/* Right Content Side */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-8 pt-6 lg:pl-8 lg:pt-0"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-[2px] bg-primary" />
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary">About Us</span>
            </div>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-6">
              {homepage.aboutHeading}
            </h2>
            <p className="text-lg leading-relaxed text-slate-600 mb-4">{homepage.aboutContent}</p>
            <p className="text-base leading-relaxed text-slate-500 font-light">{about.story}</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 pt-2">
            <div className="group rounded-xl bg-white p-6 shadow-premium hover:shadow-premium-hover transition-all duration-300 border border-slate-100 hover:border-primary/20">
              <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-primary-light/50 w-12 h-12 text-primary group-hover:scale-110 transition-transform">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Our Mission</h3>
              <p className="text-sm leading-relaxed text-slate-600">{about.mission}</p>
            </div>
            
            <div className="group rounded-xl bg-white p-6 shadow-premium hover:shadow-premium-hover transition-all duration-300 border border-slate-100 hover:border-primary/20">
              <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-primary/10 w-12 h-12 text-primary group-hover:scale-110 transition-transform">
                <Lightbulb className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Our Vision</h3>
              <p className="text-sm leading-relaxed text-slate-600">{about.vision}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
