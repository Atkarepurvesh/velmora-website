"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Bot, Search, Sparkles } from "lucide-react";
import { AI_SOLUTIONS, CORE_SERVICES } from "@/data/velmoraData";

export function ServicesExplorer() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filteredCore = CORE_SERVICES.filter(
    (s) =>
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.shortDesc.toLowerCase().includes(q)
  );

  const filteredAI = AI_SOLUTIONS.filter(
    (a) =>
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.problem.toLowerCase().includes(q) ||
      a.solution.toLowerCase().includes(q)
  );

  return (
    <div>
      <search className="mx-auto max-w-xl">
        <label htmlFor="service-search" className="sr-only">
          Search Velmora services and AI solutions
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            id="service-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services (e.g. WhatsApp, CRM, Export, RAG, Website)..."
            className="w-full rounded-xl border border-slate-300 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-900 shadow-xs placeholder:text-slate-400 focus:border-[#0879C9]"
          />
        </div>
      </search>

      {/* Core Services */}
      <div className="mt-12">
        <h2 className="font-heading text-2xl font-bold text-[#061C35]">
          5 Core Service Categories
        </h2>
        {filteredCore.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500">No core services match &ldquo;{query}&rdquo;.</p>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCore.map((svc) => (
              <article
                key={svc.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-[#0879C9] hover:shadow-md"
              >
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#061C35]/5 px-3 py-1 text-xs font-semibold text-[#061C35]">
                    <Sparkles className="h-3 w-3 text-[#E5B94F]" />
                    {svc.category}
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold text-[#061C35]">
                    {svc.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{svc.shortDesc}</p>
                </div>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <Link
                    href={`/services/${svc.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0879C9] hover:underline"
                  >
                    Explore Service Page
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* 10 AI Solutions */}
      <div className="mt-16">
        <h2 className="font-heading text-2xl font-bold text-[#061C35]">
          10 Specialized AI Solutions &amp; Intelligent Agents
        </h2>
        {filteredAI.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500">No AI solutions match &ldquo;{query}&rdquo;.</p>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {filteredAI.map((ai) => (
              <article
                key={ai.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <Bot className="h-5 w-5 text-[#0879C9]" />
                    <h3 className="font-heading text-lg font-bold text-[#061C35]">
                      {ai.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm text-slate-600">
                    <strong className="text-[#061C35]">Problem:</strong> {ai.problem}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-600">
                    <strong className="text-[#0879C9]">Solution:</strong> {ai.solution}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-200/80 pt-4">
                  <Link
                    href={`/services/${ai.slug}`}
                    className="text-sm font-semibold text-[#0879C9] hover:underline"
                  >
                    Dedicated Landing Page →
                  </Link>
                  <Link
                    href={`/contact?service=${encodeURIComponent(ai.title)}`}
                    className="rounded-lg bg-[#061C35] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0879C9]"
                  >
                    Book Demo
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
