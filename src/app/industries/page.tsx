import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { INDUSTRIES } from "@/data/velmoraData";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Industry-specific digital transformation and AI automation solutions for Pharma, Manufacturing, Export-Import, E-commerce, Real Estate, and Education.",
};

export default function IndustriesPage() {
  return (
    <div className="bg-[#F8FAFC] py-14 lg:py-20">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0879C9]">
            Industries We Serve
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#061C35] sm:text-5xl">
            6 Core Industries Powered by Velmora
          </h1>
          <p className="mt-4 text-base text-slate-600">
            Every sector has unique buyer journeys, compliance needs, and operational bottlenecks. Explore our tailored industry pages below.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#0879C9] hover:shadow-lg"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#061C35] text-[#E5B94F]">
                  <Building2 className="h-6 w-6" />
                </div>
                <h2 className="mt-4 font-heading text-xl font-bold text-[#061C35] group-hover:text-[#0879C9]">
                  {ind.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{ind.shortDesc}</p>
              </div>
              <div className="mt-6 border-t border-slate-100 pt-4">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0879C9]">
                  View Industry Playbook
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
