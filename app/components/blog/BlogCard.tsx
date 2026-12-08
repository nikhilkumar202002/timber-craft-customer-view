import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiClock } from "react-icons/fi";
import type { BlogPost } from "../../data/blogPosts";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col h-full overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-xl"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-full bg-neutral-950/85 backdrop-blur-md px-3 py-1 text-[10px] font-semibold text-white border border-white/10">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-[11px] text-neutral-500">
          <span>{post.date}</span>
          <span aria-hidden="true">•</span>
          <span className="inline-flex items-center gap-1"><FiClock className="size-3" />{post.readTime}</span>
        </div>
        <h3 className="mt-2 text-base sm:text-lg font-bold leading-snug text-neutral-900 transition-colors group-hover:text-amber-800">
          {post.title}
        </h3>
        <p className="mt-2 flex-1 text-xs sm:text-sm leading-relaxed text-neutral-600 line-clamp-3">{post.excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-neutral-900">
          Read Article
          <FiArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
