import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/velmoraData";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Velmora AI automation, chatbots, website timelines, custom software, CRM integration, and export buyer research.",
};

export default function FaqPage() {
  return (
    <div className="bg-[#F8FAFC] py-14 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0879C9]">
            Knowledge Center
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#061C35] sm:text-5xl">
            Frequently Asked Questions
          </h1>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((faq) => (
            <details
              key={faq.q}
              className="velmora-accordion rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <summary className="flex items-center justify-between gap-4 font-heading text-base font-semibold text-[#061C35]">
                <span>{faq.q}</span>
                <ChevronDown className="accordion-chevron h-5 w-5 shrink-0 text-[#0879C9]" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{faq.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-xl bg-[#0879C9] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0663A6]"
          >
            Still Have Questions? Contact Velmora
          </Link>
        </div>
      </div>
    </div>
  );
}
