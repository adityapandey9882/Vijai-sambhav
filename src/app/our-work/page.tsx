import type { Metadata } from "next";
import OurWorkPageClient from "@/components/OurWorkPageClient";

export const metadata: Metadata = {
  title: "Our Work | Vijai Sambhav Foundation",
  description:
    "Explore the programs and initiatives of Vijai Sambhav Foundation in education, healthcare, and social awareness.",
};

export default function OurWorkPage() {
  return <OurWorkPageClient />;
}
