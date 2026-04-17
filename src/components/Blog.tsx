"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { useBlogs } from "@/hooks/useBlogs";
import { useHomepageContent } from "@/hooks/useCmsContent";
import { formatDisplayDate, getBlogSlug } from "@/utils/cms";

export default function Blog() {
  const { homepage } = useHomepageContent();
  const { blogs } = useBlogs();

  const selectedPosts = homepage.blogPreviewIds
    .map((id) => blogs.find((blog) => blog.id === id))
    .filter((blog): blog is (typeof blogs)[number] => Boolean(blog));

  const posts = (selectedPosts.length ? selectedPosts : blogs).slice(0, 3);

  return (
    <section id="blog" className="bg-slate-50 py-10">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-5 lg:mb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="mb-3 block text-sm font-bold uppercase tracking-wider text-primary">
              Our Blog
            </span>
            <h2 className="mb-6 text-3xl font-bold text-slate-900 sm:text-4xl">
              Insights & Stories
            </h2>
            <p className="text-base text-slate-600 sm:text-lg">
              Read our latest articles, field notes, and thought leadership pieces on social development.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex w-full items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark lg:w-auto"
          >
            Read All Articles
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>

        {posts.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => {
              const readTime = Math.max(
                1,
                Math.ceil(
                  post.content
                    .trim()
                    .split(/\s+/)
                    .filter(Boolean).length / 180,
                ),
              );

              return (
                <Link
                  key={post.id}
                  href={`/blog?selected=${getBlogSlug(post)}`}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-100 bg-white transition-all duration-300 hover:shadow-2xl"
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
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <div className="mb-4 flex items-center gap-4 text-xs font-semibold">
                      <span className="uppercase tracking-widest text-primary">Blog</span>
                      <span className="text-slate-300">-</span>
                      <span className="flex items-center text-slate-500">
                        <Clock className="mr-1 h-3 w-3" />
                        {readTime} min read
                      </span>
                    </div>
                    <h3 className="mb-3 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary sm:text-2xl">
                      {post.title}
                    </h3>
                    <p className="mb-6 line-clamp-2 text-sm leading-relaxed text-slate-600">
                      {post.shortDescription}
                    </p>
                    <div className="mt-auto flex flex-col gap-2 border-t border-slate-100 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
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
            Add blog posts from admin to show homepage previews.
          </div>
        )}
      </div>
    </section>
  );
}
