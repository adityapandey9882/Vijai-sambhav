"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Our Work", href: "/our-work" },
  { name: "Media Coverage", href: "/media-coverage" },
  { name: "Gallery", href: "/gallery" },
  { name: "Events", href: "/events" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-3 bg-white/80 backdrop-blur-xl shadow-premium border-b border-slate-200/60 transition-all duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            aria-label="Go to home"
            className="flex min-w-0 items-center gap-2 group sm:gap-3"
          >
            <div className="relative h-10 w-10 overflow-hidden sm:h-12 sm:w-12 bg-primary/10 rounded-[12px] p-1.5 transition-transform group-hover:scale-105 duration-300">
              <Image
                src="/logo.png"
                alt="Vijai Sambhav logo"
                fill
                sizes="(min-width: 640px) 48px, 36px"
                className="object-contain"
              />
            </div>
            <span className="whitespace-nowrap font-extrabold tracking-tight text-slate-900 sm:text-lg lg:text-xl">
              Vijai Sambhav
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-6">
            <ul className="flex items-center gap-7">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className={`relative text-sm font-bold tracking-wide transition-all duration-300 group/link ${
                        isActive
                          ? "text-primary"
                          : "text-slate-600 hover:text-slate-950"
                      }`}
                    >
                      {link.name}
                      <span className={`absolute -bottom-1.5 left-0 h-[2px] transition-all duration-300 bg-primary ${isActive ? "w-full" : "w-0 group-hover/link:w-full"}`} />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent("open-donation-modal"))}
              className="btn-primary px-7 py-2.5 shadow-premium hover:-translate-y-1 transition-all duration-300"
            >
              Donate Now
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900 transition-colors duration-200"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-2xl border-b border-slate-100 shadow-premium-hover xl:hidden overflow-hidden origin-top"
          >
            <div className="container mx-auto flex flex-col gap-4 px-4 py-6 sm:px-6">
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`block px-5 py-3.5 text-base font-extrabold tracking-tight rounded-xl transition-all duration-200 ${
                          isActive
                            ? "bg-primary/10 text-primary"
                            : "text-slate-700 hover:bg-slate-50 hover:text-primary"
                        }`}
                      >
                        {link.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="h-px bg-slate-100 my-2 mx-5" />
              <div className="px-5 pb-4">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    window.dispatchEvent(new CustomEvent("open-donation-modal"));
                  }}
                  className="btn-primary w-full shadow-premium hover:-translate-y-0.5"
                >
                  Donate Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
