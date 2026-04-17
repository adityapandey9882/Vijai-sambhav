"use client";

import { useEffect, useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Sita Devi",
    role: "Beneficiary, Rural Rajasthan",
    initials: "SD",
    color: "from-primary to-primary-dark",
    quote:
      "The medical camp organised by Vijai Sambhav saved my daughter's life. The doctors were kind, and the follow-up care was exceptional. We had no access to healthcare before — now we do.",
    rating: 5,
  },
  {
    id: 2,
    name: "Rahul Singh",
    role: "Active Volunteer",
    initials: "RS",
    color: "from-primary to-primary-dark",
    quote:
      "Volunteering here has been the most fulfilling experience of my life. The level of transparency and dedication from the core team is unmatched. Every hour I put in feels genuinely impactful.",
    rating: 5,
  },
  {
    id: 3,
    name: "Sunita Reddy",
    role: "School Principal & Partner",
    initials: "SR",
    color: "from-primary to-primary-dark",
    quote:
      "Their approach to education is holistic. They don't just provide textbooks — they build environments where children actually want to learn. The difference in our students is night and day.",
    rating: 5,
  },
  {
    id: 4,
    name: "Mohan Kumar",
    role: "Corporate CSR Donor",
    initials: "MK",
    color: "from-primary to-primary-dark",
    quote:
      "We channel our CSR funds through Vijai Sambhav Foundation because of their meticulous reporting and accountability. Every rupee is tracked, and every initiative is impactful. A truly trustworthy partner.",
    rating: 5,
  },
  {
    id: 5,
    name: "Kavitha Rao",
    role: "Beneficiary – Women Empowerment Initiative",
    initials: "KR",
    color: "from-primary to-primary-dark",
    quote:
      "The skill development workshop gave me the confidence and tools to start my own small business. Today I support my family independently. I will always be grateful to the entire VSF team.",
    rating: 5,
  },
];

function StarIcon() {
  return (
    <svg className="h-4 w-4 fill-amber-400" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setActive((prev) => (prev + 1) % testimonials.length);
        setAnimating(false);
      }, 300);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const goTo = (index: number) => {
    setAnimating(true);
    setTimeout(() => {
      setActive(index);
      setAnimating(false);
    }, 300);
  };

  const prev = () => goTo(active === 0 ? testimonials.length - 1 : active - 1);
  const next = () => goTo((active + 1) % testimonials.length);

  const current = testimonials[active];

  return (
    <section className="relative overflow-hidden bg-slate-50 py-10 sm:py-12">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="container relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-10 text-center">
          <span className="mb-4 inline-block rounded-xl border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-primary">
            Testimonials
          </span>
          <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Voices of Change
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-500 sm:text-lg">
            Real stories from the people we serve, partner with, and work alongside every day.
          </p>
        </div>

        {/* Card */}
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className={`relative mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 sm:p-12 ${
              animating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
            }`}
          >
            {/* Quote icon */}
            <svg className="mb-6 h-10 w-10 text-primary/30" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
              <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
            </svg>

            <p className="text-lg leading-relaxed text-slate-700 sm:text-xl">
              &ldquo;{current.quote}&rdquo;
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${current.color} ring-2 ring-white/10 text-white font-black text-lg`}>
                {current.initials}
              </div>
              <div>
                <p className="font-black text-slate-900">{current.name}</p>
                <p className="text-sm text-slate-500">{current.role}</p>
                <div className="mt-1 flex gap-0.5">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <StarIcon key={`star-${current.id}-${i}`} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Prev / Next */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="absolute left-0 top-1/2 hidden -translate-y-1/2 -translate-x-4 rounded-xl border border-slate-200 bg-white p-3 text-slate-600 shadow-sm transition hover:bg-primary hover:text-white hover:border-primary sm:inline-flex sm:-translate-x-6"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-4 rounded-xl border border-slate-200 bg-white p-3 text-slate-600 shadow-sm transition hover:bg-primary hover:text-white hover:border-primary sm:inline-flex sm:translate-x-6"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3 sm:hidden">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-primary hover:text-white hover:border-primary"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-primary hover:text-white hover:border-primary"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Dot indicators */}
        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              type="button"
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === active ? "w-8 bg-primary" : "w-2 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
