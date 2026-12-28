import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Building2,
  CheckCircle2,
  Globe2,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  AI_SOLUTIONS,
  CORE_SERVICES,
  INDUSTRIES,
  PROCESS_STEPS,
  SITE_CONFIG,
  WHY_VELMORA,
} from "@/data/velmoraData";
import { VelmoraLogo } from "@/components/VelmoraLogo";
import { CataloguePrintButton } from "@/components/CataloguePrintButton";

export const metadata: Metadata = {
  title: "2-Page Business Catalogue",
  description:
    "Official 2-page Velmora corporate catalogue: Page 1 — Company Introduction & Capabilities; Page 2 — Complete Services & 10 AI Solutions Directory.",
};

export default function CataloguePage() {
  return (
    <div className="bg-slate-100 py-10 print:bg-white print:py-0">
      {/* Top Action Bar (hidden when printing) */}
      <div className="mx-auto mb-8 flex w-full max-w-[1100px] flex-wrap items-center justify-between gap-4 px-4 print:hidden">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#0879C9]">
            Official Corporate Brochure
          </p>
          <h1 className="font-heading text-2xl font-bold text-[#061C35] sm:text-3xl">
            Velmora 2-Page Business Catalogue
          </h1>
          <p className="text-sm text-slate-600">
            Page 1: Company Introduction • Page 2: Detailed Services &amp; AI Solutions
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <CataloguePrintButton />
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#061C35] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0879C9]"
          >
            Book Consultation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* ================= PAGE 1: INTRODUCTION ================= */}
      <section
        aria-label="Catalogue Page 1: Introduction"
        className="mx-auto w-full max-w-[1100px] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl print:max-w-none print:rounded-none print:border-0 print:shadow-none print:break-after-page"
      >
        {/* Page 1 Header Banner */}
        <div className="bg-[#061C35] px-8 py-8 text-white sm:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <VelmoraLogo variant="light" showTagline />
            <span className="rounded-full border border-[#E5B94F]/40 bg-[#E5B94F]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E5B94F]">
              Page 01 / 02 • Company Introduction
            </span>
          </div>

          <h2 className="mt-6 font-heading text-2xl font-extrabold leading-tight sm:text-4xl">
            Digital Transformation, Custom Software &amp;{" "}
            <span className="text-[#E5B94F]">AI Automation Solutions</span>
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Velmora empowers ambitious businesses to modernize operations, deploy 24/7 intelligent AI agents, capture qualified leads systematically, and expand into global B2B markets — all under one unified technology partner.
          </p>
        </div>

        {/* Page 1 Body */}
        <div className="space-y-7 p-8 sm:p-10">
          {/* 5 Core Objectives */}
          <div>
            <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-[#061C35]">
              <Sparkles className="h-5 w-5 text-[#0879C9]" />
              5 Core Transformation Objectives
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-5">
              {[
                "Digitize Your Business",
                "Automate Operations",
                "Generate Quality Leads",
                "Elevate Customer Experience",
                "Expand Globally",
              ].map((obj, idx) => (
                <div
                  key={obj}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5"
                >
                  <span className="text-xs font-extrabold text-[#0879C9]">0{idx + 1}</span>
                  <p className="mt-1 font-heading text-xs font-bold text-[#061C35]">{obj}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Why Choose Velmora + 6 Target Industries */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
              <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-[#061C35]">
                <ShieldCheck className="h-5 w-5 text-[#0879C9]" />
                Why Choose Velmora
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {WHY_VELMORA.map((item) => (
                  <li key={item.title} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>
                      <strong className="text-[#061C35]">{item.title}:</strong> {item.desc}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
              <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-[#061C35]">
                <Building2 className="h-5 w-5 text-[#0879C9]" />
                6 Target Industries We Serve
              </h3>
              <div className="mt-4 space-y-2.5">
                {INDUSTRIES.map((ind) => (
                  <div
                    key={ind.slug}
                    className="rounded-xl border border-slate-200/80 bg-white px-4 py-2.5"
                  >
                    <p className="font-heading text-sm font-bold text-[#061C35]">{ind.title}</p>
                    <p className="text-xs text-slate-600">{ind.shortDesc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 7-Step Process */}
          <div>
            <h3 className="font-heading text-lg font-bold text-[#061C35]">
              Our 7-Step Delivery Framework
            </h3>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-7">
              {PROCESS_STEPS.map((ps) => (
                <div
                  key={ps.step}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-center"
                >
                  <span className="font-heading text-sm font-extrabold text-[#0879C9]">
                    {ps.step}
                  </span>
                  <p className="mt-1 font-heading text-xs font-bold leading-tight text-[#061C35]">
                    {ps.title}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Page 1 Contact Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#061C35] px-6 py-4 text-xs text-slate-200">
            <div className="flex flex-wrap items-center gap-5">
              <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                <Phone className="h-4 w-4 text-[#E5B94F]" />
                {SITE_CONFIG.phoneDisplay}
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                <Mail className="h-4 w-4 text-[#E5B94F]" />
                {SITE_CONFIG.email}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe2 className="h-4 w-4 text-[#E5B94F]" />
                CRM Ready: {SITE_CONFIG.crmTarget}
              </span>
            </div>
            <span className="font-semibold text-[#E5B94F]">Page 1 of 2</span>
          </div>
        </div>
      </section>

      {/* ================= PAGE 2: COMPLETE SERVICES DIRECTORY ================= */}
      <section
        aria-label="Catalogue Page 2: Services & AI Solutions"
        className="mx-auto mt-10 w-full max-w-[1100px] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl print:mt-0 print:max-w-none print:rounded-none print:border-0 print:shadow-none"
      >
        {/* Page 2 Header Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-[#061C35] px-8 py-6 text-white sm:px-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#E5B94F]">
              Velmora Service Portfolio
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold sm:text-3xl">
              5 Core Service Pillars &amp; 10 Intelligent AI Solutions
            </h2>
          </div>
          <span className="rounded-full border border-[#E5B94F]/40 bg-[#E5B94F]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E5B94F]">
            Page 02 / 02 • Services &amp; AI
          </span>
        </div>

        <div className="space-y-7 p-8 sm:p-10">
          {/* 5 Core Services */}
          <div>
            <h3 className="font-heading text-lg font-bold text-[#061C35]">
              A. 5 Core Digital Transformation Services
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CORE_SERVICES.map((svc, idx) => (
                <div
                  key={svc.slug}
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-[#0879C9]">
                      PILLAR 0{idx + 1}
                    </span>
                    <Link
                      href={`/services/${svc.slug}`}
                      className="text-[11px] font-semibold text-[#0879C9] hover:underline print:hidden"
                    >
                      View Page →
                    </Link>
                  </div>
                  <h4 className="mt-1 font-heading text-base font-bold text-[#061C35]">
                    {svc.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{svc.shortDesc}</p>
                  <ul className="mt-2.5 space-y-1 border-t border-slate-200/80 pt-2 text-[11px] text-slate-700">
                    {svc.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-start gap-1.5">
                        <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 10 AI Solutions */}
          <div>
            <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-[#061C35]">
              <Bot className="h-5 w-5 text-[#0879C9]" />
              B. 10 Specialized AI Solutions &amp; Intelligent Agents
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {AI_SOLUTIONS.map((ai, idx) => (
                <div
                  key={ai.slug}
                  className="rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-heading text-sm font-bold text-[#061C35]">
                      {String(idx + 1).padStart(2, "0")}. {ai.title}
                    </h4>
                    <Link
                      href={`/services/${ai.slug}`}
                      className="text-[11px] font-semibold text-[#0879C9] hover:underline print:hidden"
                    >
                      Details →
                    </Link>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600">
                    <strong className="text-[#061C35]">Solves:</strong> {ai.problem}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    <strong className="text-[#0879C9]">Delivers:</strong> {ai.solution}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Page 2 Footer Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] px-6 py-4 text-xs text-slate-700">
            <p>
              <strong className="text-[#061C35]">Ready to get started?</strong> Book a free consultation at{" "}
              <span className="font-semibold text-[#0879C9]">{SITE_CONFIG.email}</span> or WhatsApp{" "}
              <span className="font-semibold text-[#061C35]">{SITE_CONFIG.phoneDisplay}</span>.
            </p>
            <span className="font-bold text-[#061C35]">Page 2 of 2</span>
          </div>
        </div>
      </section>
    </div>
  );
}
