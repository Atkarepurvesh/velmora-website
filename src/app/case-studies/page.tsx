import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CASE_STUDIES } from "@/data/velmoraData";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description:
    "Explore Velmora's demo concepts, architecture showcases, and pilot blueprints across websites, AI WhatsApp automation, CRM dashboards, and RAG systems.",
};

export default function CaseStudiesPage() {
  return (
    <div className="bg-[#F8FAFC] py-14 lg:py-20">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0879C9]">
            Portfolio &amp; Solution Blueprints
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#061C35] sm:text-5xl">
            Demos, Architecture Showcases &amp; Pilot Blueprints
          </h1>
          <p className="mt-4 text-base text-slate-600">
            In line with Velmora&apos;s transparency policy, every project below is clearly labeled as a Demo Concept, Architecture Showcase, or Pilot Blueprint.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CASE_STUDIES.map((cs) => (
            <article
              key={cs.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#0879C9]">{cs.category}</span>
                  <span className="rounded-full bg-[#E5B94F]/25 px-2.5 py-0.5 text-[11px] font-bold text-[#061C35]">
                    {cs.statusLabel}
                  </span>
                </div>
                <h2 className="mt-3 font-heading text-xl font-bold text-[#061C35]">
                  {cs.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{cs.summary}</p>
                <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
                  {cs.capabilities.map((cap) => (
                    <li key={cap} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {cs.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/contact?service=${encodeURIComponent(cs.title)}`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0879C9] hover:underline"
                >
                  Request Live Demo of This Blueprint
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
