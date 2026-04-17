"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import CTA from "@/components/CTA";
import { useContactContent } from "@/hooks/useCmsContent";
import {
  formatPhoneWithCountryCode,
  isPhoneWithTenDigits,
  phonePattern,
} from "@/utils/phone";

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  reason: "General Inquiry",
  message: "",
};

export default function ContactPage() {
  const { contact, addSubmission } = useContactContent();
  const [form, setForm] = useState(emptyForm);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const sanitizeText = (value: string) => value.replace(/[0-9]/g, "");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim() || !form.message.trim()) {
      setError("First name, last name, email, and message are required.");
      setSuccess(null);
      return;
    }

    if (form.phone && !isPhoneWithTenDigits(form.phone)) {
      setError("Phone number must include +91 and exactly 10 digits.");
      setSuccess(null);
      return;
    }

    addSubmission(form);
    setForm(emptyForm);
    setSuccess("Message sent successfully.");
    setError(null);
  }

  return (
    <div className="pt-[72px]">
      <section className="relative overflow-hidden bg-slate-900 py-10 sm:py-12 lg:py-10">
        <div className="absolute inset-0">
          <Image src="/about.jpg" alt="Contact" fill sizes="100vw" className="object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
        </div>
        <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-bold uppercase tracking-[0.25em] text-primary-light">
            Contact Us
          </span>
          <h1 className="mt-5 text-[clamp(1.9rem,8vw,4.75rem)] font-black tracking-tight text-white sm:mt-6 sm:text-5xl md:text-6xl lg:text-7xl">
            Let&apos;s Start a Conversation
          </h1>
        </div>
      </section>

      <section className="bg-white py-10 sm:py-12 lg:py-10">
        <div className="container mx-auto grid max-w-7xl gap-8 px-4 sm:gap-8 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
          <div className="space-y-6">
            <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">Get in Touch</h2>
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-100 p-6">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Address</p>
                <p className="mt-3 text-slate-700">{contact.address}</p>
              </div>
              <div className="rounded-xl border border-slate-100 p-6">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Contact</p>
                <p className="mt-3 text-slate-700">{contact.phone}</p>
                <p className="mt-1 text-slate-700">{contact.email}</p>
              </div>
              <div className="rounded-xl border border-slate-100 p-6">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Bank Details</p>
                <p className="mt-3 text-slate-700">{contact.bankName}</p>
                <p className="text-slate-700">{contact.accountName}</p>
                <p className="text-slate-700">A/C: {contact.accountNumber}</p>
                <p className="text-slate-700">IFSC: {contact.ifsc}</p>
                <p className="text-slate-700">{contact.branch}</p>
              </div>
            </div>
          </div>

           <div className="rounded-xl border border-slate-100 bg-slate-50 p-5 sm:p-10">
            <h3 className="text-xl font-black text-slate-900 sm:text-2xl">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <input
                  type="text"
                  className="w-full min-w-0 rounded-xl border border-slate-200 px-4 py-3 text-sm"
                  placeholder="First Name *"
                  value={form.firstName}
                  onChange={(event) => setForm({ ...form, firstName: sanitizeText(event.target.value) })}
                  required
                />
                <input
                  type="text"
                  className="w-full min-w-0 rounded-xl border border-slate-200 px-4 py-3 text-sm"
                  placeholder="Last Name *"
                  value={form.lastName}
                  onChange={(event) => setForm({ ...form, lastName: sanitizeText(event.target.value) })}
                  required
                />
              </div>
              <input
                type="email"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
                placeholder="Email *"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                required
              />
              <input
                type="tel"
                inputMode="tel"
                pattern={phonePattern}
                maxLength={14}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
                placeholder="+91 9876543210"
                value={form.phone}
                onFocus={() => {
                  if (!form.phone) {
                    setForm((current) => ({ ...current, phone: "+91 " }));
                  }
                }}
                onBlur={() => {
                  if (!isPhoneWithTenDigits(form.phone)) {
                    setForm((current) => ({ ...current, phone: "" }));
                  }
                }}
                onChange={(event) =>
                  setForm({ ...form, phone: formatPhoneWithCountryCode(event.target.value) })
                }
              />
              <select className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" value={form.reason} onChange={(event) => setForm({ ...form, reason: event.target.value })}>
                <option>General Inquiry</option>
                <option>Volunteering</option>
                <option>Donation</option>
                <option>Partnership / CSR</option>
                <option>Media & Press</option>
              </select>
              <textarea
                className="min-h-36 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
                placeholder="Message *"
                value={form.message}
                onChange={(event) => setForm({ ...form, message: sanitizeText(event.target.value) })}
                required
              />
              {success ? <p className="text-sm font-medium text-emerald-600">{success}</p> : null}
              {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}
              <button type="submit" className="w-full rounded-xl bg-primary px-6 py-4 text-sm font-bold text-white transition hover:bg-primary-dark">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="h-64 overflow-hidden bg-slate-100 sm:h-[28rem]">
        <iframe
          src={contact.mapIframe}
          title="Google map"
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      <CTA />
    </div>
  );
}
