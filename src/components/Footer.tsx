"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { useContactContent } from "@/hooks/useCmsContent";

export default function Footer() {
  const { contact } = useContactContent();

  return (
    <footer className="relative bg-slate-950 border-t border-slate-900 overflow-hidden text-slate-300 pb-10 pt-20 sm:pb-12 sm:pt-28">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 pointer-events-none" />
      <div className="absolute left-1/4 top-0 w-96 h-96 bg-primary/10 rounded-full blur-[128px] opacity-50 pointer-events-none" />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3 group text-white">
              <div className="relative h-12 w-12 overflow-hidden bg-white/5 p-2 rounded-xl border border-white/10 group-hover:bg-white/10 transition-colors duration-300">
                <Image src="/logo.png" alt="Vijai Sambhav logo" fill sizes="48px" className="object-contain" />
              </div>
              <span className="text-xl font-extrabold tracking-tight sm:text-2xl group-hover:text-primary-light transition-colors duration-300">
                Vijai Sambhav
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-slate-400">
              A nonprofit committed to practical support, community trust, and sustainable outcomes.
            </p>
          </div>

          <div>
            <h3 className="mb-6 text-sm font-black uppercase tracking-widest text-white">Quick Links</h3>
            <ul className="space-y-4 text-sm font-medium">
              {[
                ["/about", "About Us"],
                ["/our-work", "Our Work"],
                ["/media-coverage", "Media Coverage"],
                ["/gallery", "Gallery"],
                ["/events", "Events"],
                ["/blog", "Blog"],
                ["/contact", "Contact"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="group flex items-center transition-colors hover:text-primary-light">
                    <span>{label}</span>
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 -translate-x-2 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-sm font-black uppercase tracking-widest text-white">Get Involved</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li>
                <Link href="/contact" className="group flex items-center transition-colors hover:text-primary-light">
                  <span>Volunteer</span>
                  <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 -translate-x-2 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0" />
                </Link>
              </li>
              <li>
                <Link href="/events" className="group flex items-center transition-colors hover:text-primary-light">
                  <span>Join Events</span>
                  <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 -translate-x-2 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0" />
                </Link>
              </li>
              <li>
                <button onClick={() => window.dispatchEvent(new CustomEvent("open-donation-modal"))} className="group flex items-center text-primary-light font-bold transition-all hover:text-white cursor-pointer border-none bg-transparent p-0 text-sm">
                  <span>Donate Now</span>
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </button>
              </li>
              <li>
                <Link href="/blog" className="group flex items-center transition-colors hover:text-primary-light">
                  <span>Read Stories</span>
                  <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 -translate-x-2 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="mb-6 text-sm font-black uppercase tracking-widest text-white">Contact Info</h3>
            <div className="flex items-start gap-4 text-sm text-slate-400 group">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 border border-slate-800 transition-colors group-hover:border-primary/50 group-hover:bg-primary/10">
                <MapPin className="h-4 w-4 text-primary" />
              </div>
              <span className="min-w-0 break-words mt-2 font-medium">{contact.address}</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-slate-400 group">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 border border-slate-800 transition-colors group-hover:border-primary/50 group-hover:bg-primary/10">
                <Phone className="h-4 w-4 text-primary" />
              </div>
              <span className="font-medium">{contact.phone}</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-slate-400 group">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 border border-slate-800 transition-colors group-hover:border-primary/50 group-hover:bg-primary/10">
                <Mail className="h-4 w-4 text-primary" />
              </div>
              <span className="min-w-0 break-words font-medium">{contact.email}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-slate-800/80 pt-8 text-center lg:flex-row lg:text-left">
          <p className="text-sm font-medium text-slate-500">
            &copy; {new Date().getFullYear()} Vijai Sambhav Foundation. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm font-bold text-slate-500">
            <Link href="/admin" className="text-slate-400 transition hover:text-white px-4 py-2 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 hover:border-slate-700">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
