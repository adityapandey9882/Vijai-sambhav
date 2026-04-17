import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import PublicChrome from "@/components/cms/PublicChrome";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Vijai Sambhav Foundation",
  description: "Building a Better Tomorrow - NGO working for education & healthcare",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} scroll-smooth`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body suppressHydrationWarning className="min-h-screen flex flex-col overflow-x-hidden antialiased selection:bg-primary/20 selection:text-primary-dark font-outfit">
        <PublicChrome>{children}</PublicChrome>
      </body>
    </html>
  );
}
