import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Layers,
  MessageCircle,
  TrendingUp,
} from "lucide-react";
import { AI_SOLUTIONS, CORE_SERVICES, SITE_CONFIG } from "@/data/velmoraData";
import { ConsultationForm } from "@/components/ConsultationForm";

type Props = {
  params: Promise<{ slug: string }>;
};

const ALL_SERVICE_ROUTES = [
  ...CORE_SERVICES.map((s) => ({ slug: s.slug, title: s.title, type: "Core Service" })),
  ...AI_SOLUTIONS.map((a) => ({ slug: a.slug, title: a.title, type: "AI Solution" })),
];

export function generateStaticParams() {
  return ALL_SERVICE_ROUTES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const core = CORE_SERVICES.find((s) => s.slug === slug);
  if (core) {
    return { title: core.title, description: core.shortDesc };
  }
  const ai = AI_SOLUTIONS.find((a) => a.slug === slug);
  if (ai) {
    return { title: ai.title, description: ai.solution };
  }
  return { title: "Service Not Found" };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const core = CORE_SERVICES.find((s) => s.slug === slug);
  const ai = AI_SOLUTIONS.find((a) => a.slug === slug);

  if (!core && !ai) {
    notFound();
  }

  const routeIdx = ALL_SERVICE_ROUTES.findIndex((r) => r.slug === slug);
  const prevRoute = routeIdx > 0 ? ALL_SERVICE_ROUTES[routeIdx - 1] : null;
  const nextRoute =
    routeIdx >= 0 && routeIdx < ALL_SERVICE_ROUTES.length - 1
      ? ALL_SERVICE_ROUTES[routeIdx + 1]
      : null;

  const title = core ? core.title : ai!.title;
  const tagline = core ? core.heroTagline : ai!.solution;
  const challenges = core ? core.challenges : [ai!.problem];
  const features = core ? core.features : ai!.features;
  const benefits = core ? core.benefits : ai!.benefits;
  const howItWorks = core
    ? core.howItWorks
    : ai!.howItWorks.map((step, i) => ({
        step: `Step ${i + 1}`,
        detail: step,
      }));
  const integrations = core
    ? core.integrations
    : ["WhatsApp Business API", "Website Widget", "Syntrixa360 CRM", "REST / Webhook APIs"];
  const useCases = core
    ? core.useCases
    : [
        "Pharma & Healthcare enquiry & support automation",
        "Manufacturing & Export B2B lead qualification",
        "E-commerce & D2C customer engagement",
      ];
  const faqs = core
    ? core.faqs
    : [
        {
          q: `How quickly can Velmora deploy ${ai!.title}?`,
          a: "Most focused AI agent deployments go live within 1–3 weeks, including knowledge grounding, CRM integration, and testing.",
        },
        {
          q: "Can this integrate with our existing CRM or WhatsApp?",
          a: "Yes. Every Velmora AI solution supports API/webhook integration with existing CRMs and Syntrixa360.",
        },
      ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#061C35] py-16 text-white lg:py-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#0879C9]/25 blur-3xl" />
        <div className="relative mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/services"
              className="text-xs font-semibold uppercase tracking-wider text-[#E5B94F] hover:underline"
            >
              ← All 15 Service Routes
            </Link>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200">
              Service Route {String(routeIdx + 1).padStart(2, "0")} of {ALL_SERVICE_ROUTES.length}
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-bold sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#book-demo"
              className="inline-flex items-center gap-2 rounded-xl bg-[#E5B94F] px-6 py-3 text-sm font-bold text-[#061C35] hover:bg-[#d4a63b]"
            >
              Book Free Demo
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* How This Service Builds Your Business */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-12">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="rounded-3xl border border-[#0879C9]/20 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0879C9]">
              <TrendingUp className="h-4 w-4" />
              How This Service Builds Your Business
            </div>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#061C35]">
              Direct Revenue, Lead &amp; Efficiency Impact
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
              {core ? core.solutionSummary : ai!.solution} By replacing manual friction with structured digital workflows, {title} helps your team capture more qualified enquiries, respond faster than competitors, and convert visitors into long-term customers.
            </p>
          </div>
        </div>
      </section>

      {/* Business Challenges & Solution */}
      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-red-100 bg-red-50/50 p-6">
            <h2 className="font-heading text-xl font-bold text-[#061C35]">
              Business Challenges Solved
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              {challenges.map((c) => (
                <li key={c} className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-sky-100 bg-sky-50/50 p-6">
            <h2 className="font-heading text-xl font-bold text-[#061C35]">
              Measured Business Benefits
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Key Features & How It Works */}
      <section className="border-y border-slate-200 bg-[#F8FAFC] py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#061C35]">
              Key Features
            </h2>
            <ul className="mt-5 grid gap-3">
              {features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium text-slate-800"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0879C9]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-[#061C35]">
              How It Works
            </h2>
            <div className="mt-5 space-y-3">
              {howItWorks.map((item, idx) => (
                <div
                  key={item.step}
                  className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#061C35] font-heading text-xs font-bold text-[#E5B94F]">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[#061C35]">
                      {item.step}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Supported Integrations & Industry Use Cases */}
      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center gap-2">
              <Cpu className="h-5 w-5 text-[#0879C9]" />
              <h2 className="font-heading text-xl font-bold text-[#061C35]">
                Supported Integrations
              </h2>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {integrations.map((intg) => (
                <span
                  key={intg}
                  className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#061C35]"
                >
                  {intg}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-[#0879C9]" />
              <h2 className="font-heading text-xl font-bold text-[#061C35]">
                Industry Use Cases
              </h2>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              {useCases.map((uc) => (
                <li key={uc} className="flex items-start gap-2">
                  <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#0879C9]" />
                  <span>{uc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-slate-200 bg-[#F8FAFC] py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[#061C35]">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="velmora-accordion rounded-xl border border-slate-200 bg-white p-5"
              >
                <summary className="flex items-center justify-between gap-4 font-heading text-sm font-semibold text-[#061C35]">
                  <span>{faq.q}</span>
                  <ChevronDown className="accordion-chevron h-4 w-4 shrink-0 text-[#0879C9]" />
                </summary>
                <p className="mt-2.5 text-sm text-slate-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Book Demo */}
      <section id="book-demo" className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-bold text-[#061C35]">
              Book a Free Demo for {title}
            </h2>
            <p className="mt-1 mb-6 text-sm text-slate-600">
              Tell us about your business and we&apos;ll walk you through a tailored live implementation plan.
            </p>
            <ConsultationForm defaultService={title} />
          </div>
        </div>
      </section>

      {/* Sequential Service Route Navigator */}
      <section className="border-t border-slate-200 bg-[#F8FAFC] py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          {prevRoute ? (
            <Link
              href={`/services/${prevRoute.slug}`}
              className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 transition-all hover:border-[#0879C9]"
            >
              <ArrowLeft className="h-5 w-5 text-slate-400 group-hover:text-[#0879C9]" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Previous Service Route
                </p>
                <p className="font-heading text-sm font-bold text-[#061C35]">
                  {prevRoute.title}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextRoute && (
            <Link
              href={`/services/${nextRoute.slug}`}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-[#0879C9]/30 bg-[#061C35] px-5 py-4 text-white transition-all hover:bg-[#0B2F59]"
            >
              <div className="text-right">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#E5B94F]">
                  Next Service Route →
                </p>
                <p className="font-heading text-sm font-bold text-white">
                  {nextRoute.title}
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-[#E5B94F] transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
