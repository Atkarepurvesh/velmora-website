"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Bot, CheckCircle2, Sparkles, Workflow, Zap } from "lucide-react";
import { AI_SOLUTIONS } from "@/data/velmoraData";

export function AIShowcaseInteractive() {
  const [selectedSlug, setSelectedSlug] = useState(AI_SOLUTIONS[0].slug);
  const active = AI_SOLUTIONS.find((a) => a.slug === selectedSlug) ?? AI_SOLUTIONS[0];

  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-12">
      {/* Left Selector List */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
        {AI_SOLUTIONS.map((ai, idx) => {
          const isSelected = ai.slug === active.slug;
          return (
            <button
              key={ai.slug}
              type="button"
              onClick={() => setSelectedSlug(ai.slug)}
              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
                isSelected
                  ? "border-[#0879C9] bg-[#061C35] text-white shadow-md"
                  : "border-slate-200 bg-white text-slate-700 hover:border-[#0879C9]/50 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                    isSelected
                      ? "bg-[#E5B94F] text-[#061C35]"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-heading text-sm font-semibold">{ai.title}</span>
              </div>
              <ArrowRight
                className={`h-4 w-4 shrink-0 ${
                  isSelected ? "text-[#E5B94F]" : "text-slate-400"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Right Interactive Detail Panel */}
      <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-[#F8FAFC] p-6 shadow-xl shadow-slate-200/50 sm:p-8 lg:col-span-7">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#061C35] px-3 py-1 text-xs font-semibold text-[#E5B94F]">
              <Bot className="h-3.5 w-3.5" />
              Velmora AI Agent
            </span>
            <Link
              href={`/services/${active.slug}`}
              className="text-xs font-semibold text-[#0879C9] hover:underline"
            >
              Route: /services/{active.slug} →
            </Link>
          </div>

          <h3 className="mt-4 font-heading text-2xl font-bold text-[#061C35] sm:text-3xl">
            {active.title}
          </h3>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-red-100 bg-red-50/50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-red-700">
                Business Problem
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {active.problem}
              </p>
            </div>
            <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0879C9]">
                Velmora AI Solution
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {active.solution}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#061C35]">
                <Zap className="h-3.5 w-3.5 text-[#0879C9]" />
                Key Features
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {active.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0 text-[#E5B94F]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#061C35]">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                Business Benefits
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {active.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* How it works pipeline */}
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#061C35]">
              <Workflow className="h-3.5 w-3.5 text-[#0879C9]" />
              How It Works
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-700">
              {active.howItWorks.map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="rounded-lg bg-[#F8FAFC] border border-slate-200 px-3 py-1.5">
                    {i + 1}. {step}
                  </span>
                  {i < active.howItWorks.length - 1 && (
                    <span className="text-[#0879C9] font-bold">→</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
          <Link
            href={`/services/${active.slug}`}
            className="inline-flex items-center gap-2 rounded-xl border border-[#061C35]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#061C35] hover:border-[#0879C9] hover:text-[#0879C9]"
          >
            Open Full Solution Page
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href={`/contact?service=${encodeURIComponent(active.title)}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0879C9] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0663A6]"
          >
            Request Live Demo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
