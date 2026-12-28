import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/velmoraData";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.excerpt } : { title: "Article Not Found" };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link href="/blog" className="text-xs font-semibold uppercase tracking-wider text-[#0879C9] hover:underline">
          ← Back to Blog
        </Link>
        <div className="mt-4 flex items-center gap-3 text-xs text-slate-500">
          <span className="font-semibold text-[#0879C9]">{post.category}</span>
          <span>•</span>
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>
        <h1 className="mt-3 font-heading text-3xl font-bold text-[#061C35] sm:text-4xl">
          {post.title}
        </h1>
        <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-700">
          {post.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
        <div className="mt-10 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
          <h2 className="font-heading text-lg font-bold text-[#061C35]">
            Want to implement this in your business?
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Book a free consultation with Velmora to discuss your workflow.
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex rounded-lg bg-[#0879C9] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0663A6]"
          >
            Book Free Consultation
          </Link>
        </div>
      </div>
    </article>
  );
}
