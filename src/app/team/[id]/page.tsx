"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { useParams } from "next/navigation";
import { Mail, ArrowLeft, MapPin, GraduationCap, Briefcase } from "lucide-react";
import CTA from "@/components/CTA";
import { useTeam } from "@/hooks/useTeam";
import { team as legacyTeam } from "@/lib/team-data";

type TeamProfile = {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  fullBio?: string;
  email?: string;
  linkedin?: string;
  twitter?: string;
  expertise?: string[];
  education?: string;
  location?: string;
};

function normalizeProfile(member: TeamProfile): TeamProfile {
  return {
    ...member,
    fullBio: member.fullBio ?? member.bio,
    expertise: member.expertise ?? [],
  };
}

export default function TeamMemberPage() {
  const params = useParams<{ id?: string | string[] }>();
  const { team } = useTeam();

  const id = Array.isArray(params.id) ? params.id[0] : params.id ?? "";

  const member = useMemo(() => {
    const cmsMember = team.find((item) => item.id === id);
    const legacyMember = legacyTeam.find((item) => item.id === id);

    if (cmsMember) {
      return normalizeProfile(cmsMember as TeamProfile);
    }

    if (legacyMember) {
      return normalizeProfile(legacyMember as TeamProfile);
    }

    return null;
  }, [id, team]);

  if (!member) {
    return (
      <div className="pt-[72px]">
        <section className="bg-white py-10 sm:py-12">
          <div className="container mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 sm:p-12">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">
                Team Member Not Found
              </p>
              <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                This profile is not available right now.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                The profile may have been removed, hidden, or the link is outdated.
              </p>
              <Link
                href="/"
                className="mt-8 inline-flex items-center justify-center rounded-xl bg-primary px-5 py-3 font-bold text-white transition hover:bg-primary-dark"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const fullBio = member.fullBio || member.bio;
  const paragraphs = fullBio
    .split(/\n\s*\n/g)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  const expertise = member.expertise ?? [];
  const hasSocialLinks = Boolean(member.linkedin || member.twitter || member.email);

  return (
    <div className="pt-[72px]">
      <section className="relative overflow-hidden bg-slate-900 py-10 sm:py-12 lg:py-10">
        <div className="absolute inset-0 z-0">
          <Image
            src={member.image}
            alt={member.name}
            fill
            className="object-cover opacity-20 grayscale brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent" />
        </div>

        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <Link
            href="/#team"
            className="mb-8 inline-flex items-center text-slate-400 transition-colors group hover:text-white"
          >
            <ArrowLeft className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" />
            Back to Team
          </Link>

          <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:items-start lg:gap-8 lg:text-left">
            <div className="relative h-44 w-44 overflow-hidden rounded-xl border-4 border-white/10 bg-[#edf2f2] shadow-2xl sm:h-56 sm:w-56 lg:h-80 lg:w-80">
              <Image src={member.image} alt={member.name} fill className="object-cover object-top mix-blend-multiply" />
            </div>

            <div className="max-w-2xl flex-1">
              <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-bold uppercase tracking-widest text-primary">
                {member.role}
              </span>
              <h1 className="mb-5 text-[clamp(1.9rem,8vw,4.75rem)] font-black leading-tight text-white sm:mb-6 sm:text-4xl lg:text-6xl">
                {member.name}
              </h1>
              <p className="mb-8 text-base leading-relaxed text-slate-300 sm:text-xl">
                {member.bio}
              </p>

              {hasSocialLinks ? (
                <div className="flex items-center justify-center gap-4 lg:justify-start">
                  <a
                    href={member.linkedin || "#"}
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:bg-primary/20 hover:text-primary"
                    aria-label="LinkedIn"
                  >
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                  <a
                    href={member.twitter || "#"}
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:bg-primary/20 hover:text-primary"
                    aria-label="Twitter / X"
                  >
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                  <a
                    href={member.email ? `mailto:${member.email}` : "#"}
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:bg-primary/20 hover:text-primary"
                    aria-label="Email"
                  >
                    <Mail className="h-6 w-6" />
                  </a>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 sm:py-12 lg:py-10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3 lg:gap-8">
            <div className="lg:col-span-2">
              <div className="prose prose-slate max-w-none prose-lg">
                <h2 className="mb-8 flex items-center gap-3 text-2xl font-bold text-slate-900 sm:text-3xl">
                  <span className="h-1 w-8 rounded-full bg-primary" />
                  Biography &amp; Vision
                </h2>
                <div className="space-y-6 text-slate-600 leading-relaxed">
                  {paragraphs.map((paragraph, index) => (
                    <p key={`${member.id}-${index}`}>{paragraph}</p>
                  ))}
                </div>

                <div className="group relative mt-8 overflow-hidden rounded-xl border border-slate-100 bg-slate-50 p-6 sm:mt-10 sm:p-8 md:p-10">
                  <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-primary/5 -mr-16 -mt-16 blur-3xl transition-colors group-hover:bg-primary/10" />
                  <h3 className="relative z-10 mb-6 text-2xl font-bold text-slate-900">
                    Leader&apos;s Message
                  </h3>
                  <div className="relative z-10">
                    <span className="absolute -top-8 -left-4 select-none text-9xl font-serif leading-none italic text-primary/20">
                      &quot;
                    </span>
                    <p className="relative z-10 text-lg italic leading-relaxed text-slate-700 sm:text-xl md:text-2xl">
                      Sustainable change happens when we empower communities to lead their own development.
                      Our role is to provide the spark and the support needed for that flame to grow.
                    </p>
                    <div className="mt-8 flex items-center gap-4">
                      <div className="h-0.5 w-12 bg-primary/30" />
                      <div className="font-bold text-primary">- {member.name}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-8">
                <h3 className="mb-6 border-b border-slate-200 pb-4 text-xl font-bold text-slate-900">
                  Quick Information
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">
                        Based In
                      </div>
                      <div className="font-semibold text-slate-700">
                        {member.location || "Location not specified"}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">
                        Education
                      </div>
                      <div className="font-semibold text-slate-700">
                        {member.education || "Education details not listed"}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">
                        Expertise
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {expertise.length ? (
                          expertise.map((exp, index) => (
                            <span
                              key={`${member.id}-exp-${index}`}
                              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600"
                            >
                              {exp}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-slate-500">
                            Expertise details not listed yet.
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-primary/10 bg-primary/5 p-8">
                <h3 className="mb-4 text-xl font-bold text-slate-900">Want to connect?</h3>
                <p className="mb-6 text-sm text-slate-600">
                  Have any questions about {member.name.split(" ")[0]}&apos;s work or want to collaborate?
                </p>
                <a
                  href={member.email ? `mailto:${member.email}` : "#"}
                  className="inline-flex w-full items-center justify-center rounded-xl bg-primary py-4 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-dark"
                >
                  Message Directly
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
