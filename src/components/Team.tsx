"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { team } from "@/lib/team-data";
import { motion } from "framer-motion";

const containerVariant = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariant = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Team() {
  return (
    <section id="team" className="py-10 sm:py-12 bg-neutral-light relative">
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-white to-transparent pointer-events-none" />
      
      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-primary" />
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Team</span>
            <span className="w-8 h-[2px] bg-primary" />
          </div>
          <h2 className="mb-6 text-[clamp(2rem,4vw,3rem)] font-extrabold text-slate-900 leading-tight">
            Meet the Change Makers
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            A diverse group of professionals united by a shared purpose: to create sustainable and equitable opportunities for everyone.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {team.map((member, idx) => (
            <motion.div 
              variants={itemVariant}
              key={idx} 
              className="group flex h-full w-full max-w-[24rem] flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-premium transition-all duration-300 hover:shadow-premium-hover hover:-translate-y-1.5"
            >
              <div className="relative h-64 w-full overflow-hidden bg-[#edf2f2]">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(min-width: 640px) 24rem, 100vw"
                  className="object-cover object-top mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-primary transition-colors">{member.name}</h3>
                <p className="text-primary text-sm font-bold tracking-wide uppercase mt-1 mb-4">{member.role}</p>
                <p className="text-slate-600 text-sm mb-6 line-clamp-3 leading-relaxed flex-1">
                  {member.bio}
                </p>

                <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex gap-4 text-slate-400">
                    <a href={member.linkedin} aria-label="LinkedIn" className="hover:text-primary hover:scale-110 transition-all flex items-center justify-center">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                    </a>
                    <a href={member.twitter} aria-label="Twitter / X" className="hover:text-primary hover:scale-110 transition-all flex items-center justify-center">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                    </a>
                    <a href={`mailto:${member.email}`} aria-label="Email" className="hover:text-primary hover:scale-110 transition-all flex items-center justify-center">
                      <Mail className="w-5 h-5" />
                    </a>
                  </div>
                  <Link
                    href={`/team/${member.id}`}
                    className="inline-flex items-center text-sm text-primary font-bold hover:text-primary-dark transition-colors"
                  >
                    Know More
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
