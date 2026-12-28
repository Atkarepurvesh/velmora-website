import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/velmoraData";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "Insights from Velmora on AI automation, WhatsApp lead engines, digital product catalogues, and RAG/MCP enterprise knowledge bases.",
};

export default function BlogPage() {
  return (
    <div className="bg-[#F8FAFC] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0879C9]">
            Velmora Insights
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#061C35] sm:text-5xl">
            Blog &amp; Digital Transformation Guides
          </h1>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-semibold text-[#0879C9]">{post.category}</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="mt-3 font-heading text-lg font-bold text-[#061C35]">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
              </div>
              <div className="mt-6 border-t border-slate-100 pt-4">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0879C9] hover:underline"
                >
                  Read Article
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
