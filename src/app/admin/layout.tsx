"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  CalendarDays,
  Contact,
  ExternalLink,
  X,
  FolderKanban,
  GalleryHorizontal,
  House,
  ImageIcon,
  Info,
  LayoutDashboard,
  LogOut, 
  Menu, 
  Newspaper,
  User,
  Users,
} from "lucide-react";
import LinkNext from "next/link";
import AdminBackToTop from "@/components/admin/AdminBackToTop";

const sidebarLinks = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Homepage", href: "/admin/homepage", icon: House },
  { name: "Experts", href: "/admin/experts", icon: Users },
  { name: "About", href: "/admin/about", icon: Info },
  { name: "Events", href: "/admin/events", icon: CalendarDays },
  { name: "Blog", href: "/admin/blog", icon: Newspaper },
  { name: "Gallery", href: "/admin/gallery", icon: GalleryHorizontal },
  { name: "Media Coverage", href: "/admin/media-coverage", icon: ImageIcon },
  { name: "Our Work", href: "/admin/our-work", icon: FolderKanban },
  { name: "Contact", href: "/admin/contact", icon: Contact },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const normalizedPathname = pathname?.replace(/\/+$/, "") || "/";

  useEffect(() => {
    if (!isSidebarOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  const isLinkActive = (href: string) => {
    if (href === "/admin") {
      return normalizedPathname === "/admin";
    }

    return normalizedPathname === href || normalizedPathname.startsWith(`${href}/`);
  };

  const activeLink =
    sidebarLinks.find((link) => isLinkActive(link.href)) ?? sidebarLinks[0];

  useEffect(() => {
    document.documentElement.classList.add("admin-scrollbar-hidden");

    return () => {
      document.documentElement.classList.remove("admin-scrollbar-hidden");
    };
  }, []);

  return (
    <div className="bg-slate-50 relative min-h-screen overflow-hidden text-slate-900 flex">
      {/* Sidebar Overlay for Mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-[280px] bg-slate-950 text-slate-300 transform transition-transform duration-300 ease-in-out lg:translate-x-0 flex flex-col shadow-2xl lg:shadow-none border-r border-slate-900 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-slate-800/80 shrink-0">
          <LinkNext href="/admin" className="flex items-center gap-3 w-full group">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-black text-white shadow-sm transition-all group-hover:scale-105">
              V
            </div>
            <div className="min-w-0 flex-1">
              <span className="block truncate text-sm font-extrabold tracking-tight text-white group-hover:text-primary-light transition-colors">
                NGO Admin
              </span>
            </div>
          </LinkNext>
          <button
            type="button"
            onClick={() => setIsSidebarOpen(false)}
            className="inline-flex items-center justify-center rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="admin-hidden-scrollbar flex-1 overflow-y-auto w-full py-6 px-4 space-y-6">
          <div className="space-y-1">
            <p className="px-3 text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">
              Management
            </p>
            {sidebarLinks.map((link) => {
              const isActive = isLinkActive(link.href);
              return (
                <LinkNext 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-primary text-white shadow-sm shadow-primary/20"
                      : "text-slate-400 hover:bg-slate-800/50 hover:text-white"
                  }`}
                >
                  <link.icon className={`w-4 h-4 shrink-0 transition-colors ${isActive ? "text-white" : "text-slate-500 group-hover:text-slate-300"}`} />
                  <span className="truncate">{link.name}</span>
                </LinkNext>
              );
            })}
          </div>
        </div>

        <div className="shrink-0 p-4 border-t border-slate-800/80 bg-slate-950/50">
          <div className="space-y-1">
            <LinkNext
              href="/"
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-slate-400 transition-all hover:bg-slate-800/50 hover:text-white"
            >
              <ExternalLink className="w-4 h-4" />
              View Live Site
            </LinkNext>
            <button
              type="button"
              disabled={isSigningOut}
              onClick={async () => {
                setIsSigningOut(true);
                try {
                  await fetch("/api/admin/logout", { method: "POST" });
                } finally {
                  router.replace("/login");
                  router.refresh();
                }
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-red-400 transition-all hover:bg-red-500/10 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <LogOut className="w-4 h-4" />
              {isSigningOut ? "Signing Out..." : "Sign Out"}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 min-h-screen relative lg:ml-[280px]">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-x-4 border-b border-slate-200 bg-white/80 px-4 shadow-sm backdrop-blur-md sm:gap-x-6 sm:px-6 lg:px-8">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="-m-2.5 p-2.5 text-slate-700 lg:hidden hover:text-slate-900 transition-colors"
          >
            <span className="sr-only">Open sidebar</span>
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <div className="flex flex-1 items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 text-sm">
                <span className="text-slate-500 font-medium">Workspace</span>
                <span className="text-slate-300">/</span>
                <span className="text-slate-900 font-bold">{activeLink.name}</span>
              </div>
              <div className="sm:hidden text-sm font-bold text-slate-900">{activeLink.name}</div>
            </div>
            
            <div className="flex items-center gap-x-4 lg:gap-x-6">
              <div className="flex items-center gap-3 group border-l border-slate-200 pl-4 lg:pl-6">
                <div className="text-right hidden sm:block leading-tight">
                  <p className="text-sm font-bold text-slate-900">Admin User</p>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Website Access</p>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 border border-slate-200 text-slate-600 transition-colors group-hover:border-primary group-hover:text-primary">
                  <User className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 px-4 py-8 sm:px-6 lg:px-8 bg-slate-50/50">
          <div className="mx-auto w-full max-w-[1440px]">
            {children}
          </div>
        </div>
        <AdminBackToTop />
      </main>
    </div>
  );
}
