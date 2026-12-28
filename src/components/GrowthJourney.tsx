"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, XCircle } from "lucide-react";
import { GROWTH_STAGES } from "@/data/growthStages";

export function GrowthJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = GROWTH_STAGES[activeIndex];

  return (
    <div className="mt-10 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xl shadow-slate-200/50 sm:p-8">
      {/* Stage Stepper Tabs */}
      <div
        role="tablist"
        aria-label="Business Growth Stages"
        className="grid gap-2 sm:grid-cols-5"
      >
        {GROWTH_STAGES.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(idx)}
              className={`group flex flex-col items-start rounded-2xl border p-3.5 text-left transition-all ${
                isSelected
                  ? "border-[#0879C9] bg-[#061C35] text-white shadow-md"
                  : "border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-[#0879C9]/40 hover:bg-white"
              }`}
            >
              <span
                className={`text-[11px] font-bold uppercase tracking-wider ${
                  isSelected ? "text-[#E5B94F]" : "text-[#0879C9]"
                }`}
              >
                {item.stage}
              </span>
              <span className="mt-1 font-heading text-xs font-bold leading-snug sm:text-sm">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Stage Content */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#0879C9]/10 px-3 py-1 text-xs font-semibold text-[#0879C9]">
            <Sparkles className="h-3.5 w-3.5" />
            {current.stage} • {current.outcomeBadge}
          </div>

          <h3 className="mt-3 font-heading text-2xl font-bold text-[#061C35] sm:text-3xl">
            {current.headline}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {current.howItBuildsBusiness}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {current.keyDeliverables.map((del) => (
              <span
                key={del}
                className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#061C35]"
              >
                {del}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href={`/services/${current.slug}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0879C9] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0663A6]"
            >
              Open {current.title} Page
              <ArrowRight className="h-4 w-4" />
            </Link>
            {activeIndex < GROWTH_STAGES.length - 1 && (
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => prev + 1)}
                className="text-sm font-semibold text-[#061C35] hover:text-[#0879C9]"
              >
                Next: {GROWTH_STAGES[activeIndex + 1].stage} →
              </button>
            )}
          </div>
        </div>

        {/* Before vs After Comparison Card */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-red-200/70 bg-red-50/60 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-700">
              <XCircle className="h-4 w-4" />
              Without This Stage
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {current.beforeVelmora}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              With Velmora
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-800 font-medium">
              {current.withVelmora}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
