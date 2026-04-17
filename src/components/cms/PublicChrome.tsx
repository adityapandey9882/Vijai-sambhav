"use client";

import { usePathname } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import DonationModal from "@/components/DonationModal";
import FloatingWhatsApp from "@/components/cms/FloatingWhatsApp";
import PublicBackToTop from "@/components/cms/PublicBackToTop";

export default function PublicChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");
  const isAuthRoute = pathname === "/login";

  if (isAdminRoute || isAuthRoute) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <DonationModal />
      <PublicBackToTop />
      <FloatingWhatsApp />
      <Footer />
    </>
  );
}
