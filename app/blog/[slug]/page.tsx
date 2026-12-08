import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiClock, FiCalendar, FiArrowRight } from "react-icons/fi";
import Breadcrumbs from "../../components/layout/Breadcrumbs";
import BlogCard from "../../components/blog/BlogCard";
import { BLOG_POSTS, getBlogPost } from "../../data/blogPosts";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | TimberCraft Journal`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="w-full bg-[#fcfbf9] pb-20 pt-8 sm:pt-12">
      <article>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Journal", href: "/blog" }, { label: post.title }]} className="mb-8" />

          <header className="space-y-4 mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-900">{post.category}</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 tracking-tight leading-[1.1]">
              {post.title}
            </h1>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">{post.excerpt}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-500 pt-2 border-b border-neutral-200 pb-4">
              <span className="font-semibold text-neutral-800">{post.author}</span>
              <span aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1.5"><FiCalendar className="size-3.5" />{post.date}</span>
              <span aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1.5"><FiClock className="size-3.5" />{post.readTime}</span>
            </div>
          </header>
        </div>

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-neutral-200/90 shadow-xl">
            <Image src={post.image} alt={post.title} fill priority sizes="(max-width: 1024px) 100vw, 1024px" className="object-cover" />
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 mt-10 space-y-8 text-sm sm:text-base leading-relaxed text-neutral-700">
          {post.body.map((section, i) => (
            <section key={i} className="space-y-4">
              {section.heading && (
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">{section.heading}</h2>
              )}
              {section.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </section>
          ))}

          <aside className="rounded-2xl border border-amber-200/60 bg-amber-50/50 p-6">
            <p className="text-sm font-bold text-neutral-900">Have a question for our carvers?</p>
            <p className="mt-1 text-xs sm:text-sm text-neutral-600">
              We&apos;re always happy to talk timber, care and custom work.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs font-bold">
              <Link href="/contact" className="text-amber-900 hover:text-neutral-950">Contact the Studio &rarr;</Link>
              <Link href="/shop" className="text-amber-900 hover:text-neutral-950">Discover the Shop &rarr;</Link>
            </div>
          </aside>
        </div>
      </article>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16 pt-12 border-t border-neutral-200">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">Keep Reading</h2>
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-900 hover:text-amber-800">
            All Articles <FiArrowRight className="size-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {related.map((p) => <BlogCard key={p.slug} post={p} />)}
        </div>
      </section>
    </div>
  );
}
