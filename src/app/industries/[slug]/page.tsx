import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bot, CheckCircle2, ShieldAlert } from "lucide-react";
import { INDUSTRIES } from "@/data/velmoraData";
import { ConsultationForm } from "@/components/ConsultationForm";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return INDUSTRIES.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ind = INDUSTRIES.find((i) => i.slug === slug);
  return ind
    ? { title: `${ind.title} Solutions`, description: ind.shortDesc }
    : { title: "Industry Not Found" };
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const ind = INDUSTRIES.find((i) => i.slug === slug);
  if (!ind) notFound();

  return (
    <div>
      <section className="bg-[#061C35] py-16 text-white lg:py-20">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <Link
            href="/industries"
            className="text-xs font-semibold uppercase tracking-wider text-[#E5B94F] hover:underline"
          >
            ← Back to Industries
          </Link>
          <h1 className="mt-4 font-heading text-3xl font-bold sm:text-5xl">
            {ind.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {ind.overview}
          </p>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
            <h2 className="font-heading text-lg font-bold text-[#061C35]">
              Industry Challenges
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              {ind.challenges.map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
            <h2 className="font-heading text-lg font-bold text-[#061C35]">
              Digital &amp; CRM Solutions
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              {ind.solutions.map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0879C9]" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
            <h2 className="font-heading text-lg font-bold text-[#061C35]">
              AI &amp; Automation Capabilities
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              {ind.aiCapabilities.map((ai) => (
                <li key={ai} className="flex items-start gap-2">
                  <Bot className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{ai}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-[#F8FAFC] py-14 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-bold text-[#061C35]">
              Request a {ind.title} Consultation
            </h2>
            <p className="mt-1 mb-6 text-sm text-slate-600">
              Share your operational workflow and our specialists will design a tailored roadmap.
            </p>
            <ConsultationForm />
          </div>
        </div>
      </section>
    </div>
  );
}
