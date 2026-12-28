import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROCESS_STEPS } from "@/data/velmoraData";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Explore Velmora's 7-step digital transformation process from inquiry and solution planning to deployment and ongoing growth support.",
};

export default function OurProcessPage() {
  return (
    <div className="bg-[#F8FAFC] py-14 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0879C9]">
            7-Step Delivery Framework
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#061C35] sm:text-5xl">
            How Velmora Delivers Your Project
          </h1>
          <p className="mt-4 text-base text-slate-600">
            Structured execution from discovery and prototyping to QA, go-live, and long-term support.
          </p>
        </div>

        <div className="mt-12 space-y-5">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#061C35] font-heading text-xl font-extrabold text-[#E5B94F]">
                {item.step}
              </div>
              <div>
                <h2 className="font-heading text-xl font-bold text-[#061C35]">
                  {item.title}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0879C9] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0663A6]"
          >
            Start Step 01: Book Free Consultation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
