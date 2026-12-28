import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { SITE_CONFIG, WHY_VELMORA } from "@/data/velmoraData";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Velmora — our mission to combine digital transformation, AI automation, business compliance, and export growth under one roof.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="bg-[#061C35] py-16 text-white lg:py-20">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <p className="text-xs font-bold uppercase tracking-widest text-[#E5B94F]">
            About Velmora
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold sm:text-5xl">
            Your Long-Term Partner for Digital Transformation &amp; AI Growth
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Velmora bridges the gap between traditional business operations and modern AI-powered systems — helping ambitious companies digitize, automate, generate leads, and expand globally.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#061C35]">
                Why Businesses Partner with Velmora
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Most agencies only build a website or only sell standalone software. Velmora combines business compliance, web &amp; digital catalogues, export buyer intelligence, 10 practical AI agents, and custom CRM/ERP software into one cohesive growth architecture.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Our lead-capture systems are also architected for seamless integration with{" "}
                <strong className="text-[#061C35]">{SITE_CONFIG.crmTarget}</strong>, ensuring every website visitor, WhatsApp message, and AI chat turns into a tracked sales opportunity.
              </p>
              <div className="mt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0879C9] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0663A6]"
                >
                  Book a Free Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {WHY_VELMORA.slice(0, 4).map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5"
                >
                  <ShieldCheck className="h-5 w-5 text-[#0879C9]" />
                  <h3 className="mt-3 font-heading text-sm font-bold text-[#061C35]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
