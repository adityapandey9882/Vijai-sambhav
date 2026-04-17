"use client";

import { MessageCircleMore } from "lucide-react";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/919343381681"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-4 right-6 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-2xl shadow-primary/30 transition-transform hover:-translate-y-1 sm:bottom-5 sm:right-7 sm:h-14 sm:w-14"
    >
      <MessageCircleMore className="h-6 w-6" />
    </a>
  );
}
