"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useBlogs } from "@/hooks/useBlogs";
import { findBlogBySlug, formatDisplayDate } from "@/utils/cms";

export default function BlogPostPage() {
  const params = useParams<{ slug: string }>();
  const { blogs } = useBlogs();
  const post = findBlogBySlug(blogs, params.slug);

  if (!post) {
    return (
      <div className="pt-24 sm:pt-28">
        <div className="container mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-lg text-slate-500">Blog post not found.</p>
          <Link href="/blog" className="mt-4 inline-flex text-sm font-bold text-primary">
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-[72px]">
      <div className="border-b border-slate-100 bg-white py-4">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/blog" className="text-sm font-bold text-primary">
            Back to Blog
          </Link>
        </div>
      </div>

      <article className="py-10 sm:py-12">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Blog
          </span>
          <h1 className="mt-5 text-[clamp(1.9rem,8vw,4.75rem)] font-black tracking-tight text-slate-900 sm:mt-6 sm:text-5xl">{post.title}</h1>
          <p className="mt-5 text-base leading-relaxed text-slate-500 sm:text-xl">{post.shortDescription}</p>
          <p className="mt-6 text-sm font-bold text-slate-500">{formatDisplayDate(post.createdAt)}</p>

          <div className="relative mt-10 h-64 overflow-hidden rounded-xl shadow-xl sm:h-80 lg:h-96">
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="prose prose-slate mt-8 max-w-none">
            <p className="text-lg leading-relaxed text-slate-700">{post.content}</p>
          </div>
        </div>
      </article>
    </div>
  );
}
