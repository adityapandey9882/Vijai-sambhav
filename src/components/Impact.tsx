"use client";

import { HeartHandshake, Sparkles, TrendingUp, Users } from "lucide-react";
import { useHomepageContent } from "@/hooks/useCmsContent";
import { motion } from "framer-motion";

const iconMap = {
  heart: HeartHandshake,
  users: Users,
  chart: TrendingUp,
  sparkles: Sparkles,
};

const containerVariant = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariant = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } },
};

export default function Impact() {
  const { homepage } = useHomepageContent();

  return (
    <section id="impact" className="relative overflow-hidden bg-gradient-premium py-10 sm:py-12">
      {/* Decorative Elements */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: "radial-gradient(circle at 3px 3px, rgba(255,255,255,0.4) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-flex items-center rounded-full border border-white/20 glass px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white/90">
            Real Results
          </span>
          <h2 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight text-white leading-tight">
            Our Impact So Far
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Every number reflects a stronger community, a wider support network, and more people reached.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-10 grid gap-6 sm:mt-12 sm:grid-cols-2 xl:grid-cols-4"
        >
          {homepage.impactStats.map((stat) => {
            const Icon = iconMap[stat.icon];
            return (
              <motion.article
                variants={itemVariant}
                key={stat.id}
                className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-8 text-left backdrop-blur-xl shadow-premium hover:bg-white/10 transition-colors duration-300 group"
              >
                {/* Glow effect on hover */}
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-primary-light opacity-0 blur uppercase transition-opacity duration-500 group-hover:opacity-20 pointer-events-none" />
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl drop-shadow-sm">{stat.value}</p>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                  <p className="text-sm font-bold uppercase tracking-widest text-white/70">
                    {stat.label}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
