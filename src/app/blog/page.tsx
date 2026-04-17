import type { Metadata } from "next";
import { Suspense } from "react";
import BlogListingPage from "@/components/BlogListingPage";

export const metadata: Metadata = {
  title: "Blog | Vijai Sambhav Foundation",
  description: "Read the latest articles, field notes, and thought leadership from the Vijai Sambhav Foundation team.",
};

export default function BlogPage() {
  return (
    <Suspense fallback={<div className="pt-[72px] min-h-[40vh] bg-slate-50" />}>
      <BlogListingPage />
    </Suspense>
  );
}
