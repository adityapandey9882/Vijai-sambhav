"use client";

import Link from "next/link";
import { CalendarDays, FileText, ImageIcon, Users, Activity, ExternalLink, ShieldCheck, ArrowRight, LayoutGrid } from "lucide-react";
import { AdminButton, AdminCard } from "@/components/admin/AdminCard";
import { useBlogs } from "@/hooks/useBlogs";
import { useEvents } from "@/hooks/useEvents";
import { useGallery } from "@/hooks/useGallery";
import { useTeam } from "@/hooks/useTeam";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
};

export default function AdminDashboard() {
  const { allEvents, events: activeEvents, upcomingEvents } = useEvents();
  const { allBlogs, blogs } = useBlogs();
  const { allGallery, gallery } = useGallery();
  const { team } = useTeam();
  const activeExperts = team.filter((member) => member.isActive);

  const stats = [
    {
      label: "Total Events",
      value: String(allEvents.length),
      subtext: `${activeEvents.length} active • ${upcomingEvents.length} upcoming`,
      icon: CalendarDays,
      href: "/admin/events",
    },
    {
      label: "Blog Posts",
      value: String(allBlogs.length),
      subtext: `${blogs.length} active stories`,
      icon: FileText,
      href: "/admin/blog",
    },
    {
      label: "Gallery Images",
      value: String(allGallery.length),
      subtext: `${gallery.length} visible previews`,
      icon: ImageIcon,
      href: "/admin/gallery",
    },
    {
      label: "Expert Profiles",
      value: String(activeExperts.length),
      subtext: "Visible on experts section",
      icon: Users,
      href: "/admin/experts",
    },
  ];

  return (
    <motion.div 
      initial="hidden" 
      animate="show" 
      variants={containerVariants} 
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Activity className="w-6 h-6 text-primary" /> System Overview
          </h1>
          <p className="text-slate-500 text-sm mt-1">Manage Vijai Sambhav Foundation operations and public content.</p>
        </div>
        <Link href="/" className="inline-flex w-full sm:w-auto mt-2 sm:mt-0 group">
          <AdminButton className="w-full sm:w-auto flex items-center justify-center gap-2 group-hover:bg-primary-dark transition-all">
            <ExternalLink className="w-4 h-4 transition-transform group-hover:scale-110" /> Open Public Website
          </AdminButton>
        </Link>
      </motion.div>

      <motion.div variants={itemVariants} className="grid gap-6">
        <AdminCard className="relative overflow-hidden p-0 border-primary/20 group">
          {/* Animated Glow Backdrop */}
          <div className="absolute -inset-[100%] z-0 animate-[spin_10s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#f1f5f9_0%,#e2e8f0_50%,#f1f5f9_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 dark:bg-[conic-gradient(from_90deg_at_50%_50%,#1e293b_0%,#0f172a_50%,#1e293b_100%)]" />
          <div className="absolute inset-[1px] z-10 bg-white" />

          <div className="relative z-20 flex flex-col lg:flex-row">
            <div className="relative overflow-hidden px-6 py-8 sm:px-10 sm:py-10 flex-1">
              <div className="pointer-events-none absolute inset-y-0 right-0 w-64 bg-gradient-to-l from-primary/5 to-transparent" />
              <div className="flex items-center gap-2 mb-4">
                <span className="admin-chip border-primary/20 text-primary bg-primary/5 shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5 inline mr-1" />
                  Control Center
                </span>
                <span className="admin-chip border-emerald-500/20 text-emerald-600 bg-emerald-50 shadow-sm relative overflow-hidden">
                  <span className="absolute inset-0 bg-emerald-400/20 animate-pulse" />
                  Online
                </span>
              </div>
              <h2 className="text-[1.75rem] font-black tracking-tight text-slate-950 leading-tight">
                Manage every public section<br className="hidden sm:block" /> from one responsive workspace
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                Homepage layout, events, blogs, gallery, media coverage, contact options, and work categories
                all stay connected to the same live website content state. Changes reflect immediately on the frontend.
              </p>
            </div>

            <div className="lg:w-80 border-t lg:border-t-0 lg:border-l border-slate-200/70 bg-[linear-gradient(180deg,rgba(248,250,252,0.95),rgba(241,245,249,0.8))] px-6 py-8 sm:px-8 flex flex-col justify-center">
              <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400 mb-5">
                Quick Snapshot
              </p>
              <div className="grid gap-4">
                <div className="admin-record-card p-5 bg-white shadow-sm border border-slate-100 hover:border-primary/20 transition-colors">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                    Active Content Surface
                  </p>
                  <div className="flex items-end gap-3 mt-1">
                    <p className="text-3xl font-black text-slate-950">{activeEvents.length + blogs.length + gallery.length}</p>
                    <p className="text-sm text-slate-400 font-medium mb-1 line-clamp-1">live items</p>
                  </div>
                </div>
                <div className="admin-record-card p-5 bg-white shadow-sm border border-slate-100 hover:border-primary/20 transition-colors">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                    Expert Profiles
                  </p>
                  <div className="flex items-end gap-3 mt-1">
                    <p className="text-3xl font-black text-slate-950">{team.length}</p>
                    <p className="text-sm text-slate-400 font-medium mb-1 line-clamp-1">managed profiles</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AdminCard>
      </motion.div>

      <motion.div variants={containerVariants} className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <motion.div variants={itemVariants} key={stat.label} className="block h-full">
            <AdminCard className="h-full overflow-hidden p-0 group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative flex h-full flex-col p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-slate-600 shadow-sm transition-colors duration-300 group-hover:border-primary/20 group-hover:bg-primary/5 group-hover:text-primary">
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <Link 
                    href={stat.href} 
                    className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 transition-colors hover:text-primary"
                  >
                    Manage <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 transition-colors duration-300 group-hover:text-primary">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-slate-500">{stat.subtext}</p>
                </div>
              </div>
            </AdminCard>
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={itemVariants} className="grid gap-6">
        <AdminCard className="border-t-4 border-t-primary/80">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <LayoutGrid className="h-5 w-5 text-primary" /> Content Modules
            </h2>
            <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-600">
              7 Active Modules
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {[
              ["Homepage Build", "/admin/homepage"],
              ["Event Manager", "/admin/events"],
              ["Blog Posts", "/admin/blog"],
              ["Gallery Uploads", "/admin/gallery"],
              ["Media Coverage", "/admin/media-coverage"],
              ["Our Work", "/admin/our-work"],
              ["Contact Info", "/admin/contact"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="group relative flex items-center justify-between overflow-hidden rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 translate-x-[-100%] transition-transform duration-700 ease-in-out group-hover:translate-x-[100%]" />
                <span className="relative z-10 text-sm font-bold text-slate-700 transition-colors group-hover:text-primary">
                  {label}
                </span>
                <ArrowRight className="relative z-10 h-4 w-4 text-slate-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary" />
              </Link>
            ))}
          </div>
        </AdminCard>
      </motion.div>
    </motion.div>
  );
}
