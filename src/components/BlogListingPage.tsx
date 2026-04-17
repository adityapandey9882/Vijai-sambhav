"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { useSearchParams } from "next/navigation";
import CTA from "@/components/CTA";
import { useBlogs } from "@/hooks/useBlogs";
import { findBlogBySlug, formatDisplayDate, getBlogSlug } from "@/utils/cms";

const WORDS_PER_MINUTE = 180;

function getReadTime(content: string) {
  return Math.max(
    1,
    Math.ceil(
      content
        .trim()
        .split(/\s+/)
        .filter(Boolean).length / WORDS_PER_MINUTE,
    ),
  );
}

function sortByLatest(a: { createdAt: string }, b: { createdAt: string }) {
  return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
}

export default function BlogListingPage() {
  const { blogs } = useBlogs();
  const searchParams = useSearchParams();
  const selectedSlug = searchParams.get("selected") ?? "";
  const posts = [...blogs].sort(sortByLatest);
  const selectedPost = selectedSlug ? findBlogBySlug(posts, selectedSlug) : null;

  return (
    <div className="pt-[72px]">
      <section className="border-b border-slate-100 bg-slate-50 py-10 sm:py-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="mb-3 block text-sm font-bold uppercase tracking-wider text-primary">Our Blog</span>
          <h1 className="text-[clamp(1.75rem,7vw,3.75rem)] font-extrabold text-slate-900 sm:text-5xl">Insights &amp; Stories</h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600 sm:text-lg">
            Field notes, thought leadership, and the human stories behind our work.
          </p>
        </div>
      </section>

      {selectedPost ? (
        <section className="bg-white py-10 sm:py-12">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <article className="overflow-hidden rounded-xl border border-slate-100 bg-slate-50 shadow-sm">
              <div className="grid gap-0 lg:grid-cols-2">
                <div className="relative min-h-[260px] sm:min-h-[320px]">
                  <Image
                    src={selectedPost.image}
                    alt={selectedPost.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col p-5 sm:p-8 lg:p-10">
                  <span className="inline-flex w-fit rounded-xl bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                    Selected Blog
                  </span>
                  <h2 className="mt-4 text-2xl font-black leading-snug text-slate-900 sm:text-3xl">
                    {selectedPost.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {selectedPost.shortDescription}
                  </p>
                  <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {selectedPost.content}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-4 text-sm text-slate-500">
                    <span>{formatDisplayDate(selectedPost.createdAt)}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {getReadTime(selectedPost.content)} min read
                    </span>
                  </div>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Link
                      href={`/blog/${getBlogSlug(selectedPost)}`}
                      className="inline-flex w-full items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark sm:w-auto"
                    >
                      Open Full Article
                    </Link>
                    <Link
                      href="/blog"
                      className="inline-flex w-full items-center justify-center rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:w-auto"
                    >
                      Clear Selection
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>
      ) : null}

      <section className="bg-slate-50 py-10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-[clamp(1.5rem,6vw,2.25rem)] font-bold text-slate-900 sm:mb-10 sm:text-3xl">All Articles</h2>

          {posts.length ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => {
                const slug = getBlogSlug(post);
                const isSelected = selectedPost?.id === post.id;

                return (
                  <Link
                    key={post.id}
                    href={`/blog?selected=${slug}`}
                    className={`group flex flex-col overflow-hidden rounded-xl border bg-white transition-all duration-300 hover:shadow-2xl ${
                      isSelected ? "border-primary/40 ring-2 ring-primary/20" : "border-slate-100"
                    }`}
                  >
                    <div className="relative h-48 overflow-hidden sm:h-56">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-8">
                      <div className="mb-4 flex items-center gap-4 text-xs font-semibold">
                        <span className="uppercase tracking-widest text-primary">Blog</span>
                        <span className="text-slate-300">-</span>
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <Clock className="h-3 w-3" />
                          {getReadTime(post.content)} min read
                        </span>
                      </div>
                      <h3 className="mb-3 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary sm:text-2xl">
                        {post.title}
                      </h3>
                      <p className="mb-6 line-clamp-2 text-sm leading-relaxed text-slate-600">
                        {post.shortDescription}
                      </p>
                      <div className="mt-auto flex flex-col gap-2 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
                        <span className="text-sm font-medium text-slate-500">
                          {formatDisplayDate(post.createdAt)}
                        </span>
                        <ArrowRight className="h-5 w-5 -rotate-45 text-slate-400 transition-transform group-hover:rotate-0 group-hover:text-primary" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
              No blog posts available yet.
            </div>
          )}
        </div>
      </section>

      <CTA />
    </div>
  );
}
