import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Building2,
  CheckCircle2,
  ChevronDown,
  Code2,
  FileCheck2,
  Globe2,
  Layers,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Workflow,
} from "lucide-react";
import {
  CASE_STUDIES,
  CORE_SERVICES,
  FAQS,
  INDUSTRIES,
  PROBLEMS_WE_SOLVE,
  PROCESS_STEPS,
  SITE_CONFIG,
  WHY_VELMORA,
} from "@/data/velmoraData";
import { ConsultationForm } from "@/components/ConsultationForm";
import { GrowthJourney } from "@/components/GrowthJourney";
import { AIShowcaseInteractive } from "@/components/AIShowcaseInteractive";
import { MasterSequenceBlueprint } from "@/components/MasterSequenceBlueprint";

const SERVICE_ICONS = [Globe2, FileCheck2, TrendingUp, Bot, Code2];

export default function HomePage() {
  return (
    <div>
      {/* Section 2: Modern Enterprise Hero Section */}
      <section className="relative overflow-hidden bg-[#061C35] py-12 text-white lg:py-16">
        {/* Subtle Tech Grid & Radial Glows */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(229,185,79,0.28) 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-[#0879C9]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-[#E5B94F]/15 blur-3xl" />

        <div className="relative mx-auto grid w-full items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10 xl:px-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5B94F]/40 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#E5B94F] backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Velmora • Digital Transformation &amp; AI Automation
            </div>

            <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
              Transform Your Business with{" "}
              <span className="bg-gradient-to-r from-[#F5D06B] to-[#E5B94F] bg-clip-text text-transparent">
                AI, Automation
              </span>{" "}
              &amp; Technology
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Build smarter operations, generate quality leads, and scale globally with Velmora&apos;s end-to-end websites, business compliance, custom CRM/ERP software, and 10 intelligent AI agents.
            </p>

            {/* 5 Core Objectives */}
            <ul className="mt-6 grid gap-2.5 text-sm text-slate-200 sm:grid-cols-2">
              {[
                "Digitize Your Business",
                "Automate Repetitive Operations",
                "Generate More Business Leads",
                "Expand into Global Markets",
                "Elevate Customer Experience",
              ].map((obj) => (
                <li key={obj} className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E5B94F]/15 text-[#E5B94F]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E5B94F] px-6 py-3.5 text-sm font-bold text-[#061C35] shadow-lg shadow-[#E5B94F]/20 transition-all hover:-translate-y-0.5 hover:bg-[#d4a63b]"
              >
                Book Free Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#growth-journey"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
              >
                See How Velmora Grows Your Business
              </a>
            </div>
          </div>

          {/* Right Side: Interactive Command Center Preview */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-gradient-to-b from-white/10 to-white/5 p-6 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  <span className="font-heading text-xs font-semibold tracking-wide text-white">
                    VELMORA AI COMMAND CENTER
                  </span>
                </div>
                <span className="rounded-full bg-[#0879C9]/40 px-2.5 py-0.5 text-[11px] font-semibold text-sky-200">
                  5 Stages • 15 Routes
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-[#061C35]/80 p-4">
                  <p className="text-[11px] font-medium text-slate-400">Lead Engine</p>
                  <p className="mt-1 font-heading text-xl font-bold text-white">24/7 Active</p>
                  <p className="mt-1 text-[11px] text-emerald-400">Web + WhatsApp + Voice</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#061C35]/80 p-4">
                  <p className="text-[11px] font-medium text-slate-400">AI Workforce</p>
                  <p className="mt-1 font-heading text-xl font-bold text-[#E5B94F]">10 Agents</p>
                  <p className="mt-1 text-[11px] text-sky-300">Sales, Support &amp; RAG</p>
                </div>
              </div>

              <div className="mt-3 rounded-2xl border border-white/10 bg-[#061C35]/80 p-4">
                <p className="text-xs font-semibold text-white">End-to-End Business Lead Flow</p>
                <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-slate-200">
                  <span className="rounded-md bg-white/10 px-2.5 py-1">Visitor</span>
                  <span className="text-[#E5B94F]">→</span>
                  <span className="rounded-md bg-[#0879C9]/50 px-2.5 py-1 text-white">AI / WhatsApp</span>
                  <span className="text-[#E5B94F]">→</span>
                  <span className="rounded-md bg-[#E5B94F]/20 px-2.5 py-1 text-[#E5B94F]">
                    {SITE_CONFIG.crmTarget} CRM
                  </span>
                  <span className="text-[#E5B94F]">→</span>
                  <span className="rounded-md bg-emerald-500/20 px-2.5 py-1 text-emerald-300">Revenue</span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-slate-300">
                <span>6 Target Industries Supported</span>
                <Link href="/services" className="font-semibold text-[#E5B94F] hover:underline">
                  Explore All Routes →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW Executive At-a-Glance Overview (Everything Visible in One View) */}
      <section className="border-b border-slate-200 bg-white py-12">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0879C9]">
                Velmora Ecosystem At a Glance
              </p>
              <h2 className="mt-1 font-heading text-2xl font-bold text-[#061C35] sm:text-3xl">
                Everything Velmora Delivers — In One Clear View
              </h2>
            </div>
            <Link
              href="/services"
              className="text-sm font-semibold text-[#0879C9] hover:underline"
            >
              Browse Full Service Directory →
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {/* Column 1: 5 Core Pillars */}
            <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-7">
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-xl font-bold text-[#061C35]">
                  5 Core Business Pillars
                </h3>
                <span className="rounded-full bg-[#061C35] px-3.5 py-1 text-xs font-bold text-[#E5B94F]">
                  Foundation → Scale
                </span>
              </div>
              <ul className="mt-5 space-y-3 text-base font-medium text-slate-800">
                {CORE_SERVICES.map((s, i) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-4 py-3 transition-colors hover:border-[#0879C9] hover:text-[#0879C9]"
                    >
                      <span>0{i + 1}. {s.title}</span>
                      <ArrowRight className="h-4 w-4 text-slate-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: 10 AI Agents */}
            <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-7">
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-xl font-bold text-[#061C35]">
                  10 Specialized AI Agents
                </h3>
                <span className="rounded-full bg-[#0879C9] px-3.5 py-1 text-xs font-bold text-white">
                  24/7 Automation
                </span>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {[
                  { title: "AI Chatbot", slug: "ai-chatbot-development" },
                  { title: "WhatsApp Bot", slug: "whatsapp-automation" },
                  { title: "AI Voice Agent", slug: "ai-voice-agent" },
                  { title: "AI Sales Agent", slug: "ai-sales-agent" },
                  { title: "Support Agent", slug: "ai-customer-support-agent" },
                  { title: "Email Assistant", slug: "ai-email-assistant" },
                  { title: "Document AI", slug: "ai-document-assistant" },
                  { title: "RAG / MCP Base", slug: "ai-knowledge-base" },
                  { title: "Meeting AI", slug: "ai-meeting-assistant" },
                  { title: "Recommender", slug: "ai-recommendation-engine" },
                ].map((agent) => (
                  <Link
                    key={agent.slug}
                    href={`/services/${agent.slug}`}
                    className="rounded-xl border border-slate-200/80 bg-white px-4 py-2.5 text-base font-medium text-slate-800 transition-colors hover:border-[#0879C9] hover:text-[#0879C9]"
                  >
                    {agent.title}
                  </Link>
                ))}
              </div>
            </div>

            {/* Column 3: 6 Target Industries */}
            <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-7">
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-xl font-bold text-[#061C35]">
                  6 Target Industries
                </h3>
                <span className="rounded-full bg-emerald-600 px-3.5 py-1 text-xs font-bold text-white">
                  Sector Playbooks
                </span>
              </div>
              <ul className="mt-5 space-y-2.5 text-base font-medium text-slate-800">
                {INDUSTRIES.map((ind) => (
                  <li key={ind.slug}>
                    <Link
                      href={`/industries/${ind.slug}`}
                      className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-4 py-2.5 transition-colors hover:border-[#0879C9] hover:text-[#0879C9]"
                    >
                      <span>{ind.title}</span>
                      <ArrowRight className="h-4 w-4 text-slate-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* NEW Interactive Section: How Velmora Services Build Your Business Step-by-Step */}
      <section id="growth-journey" className="border-b border-slate-200 bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0879C9]">
              Step-by-Step Business Growth Roadmap
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#061C35] sm:text-4xl">
              How Velmora&apos;s Services Build &amp; Scale Your Business
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Each service builds a dedicated growth pillar for your business — from legal compliance to 24/7 AI automation and global export revenue.
            </p>
          </div>

          <GrowthJourney />
        </div>
      </section>

      {/* Complete 15-Step Master Execution Sequence */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-white to-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E5B94F]/50 bg-[#E5B94F]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#061C35]">
              Complete 15-Service Master Sequence
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold text-[#061C35] sm:text-4xl">
              Recommended Execution Order: Step 01 → Step 15
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Follow this structured 15-step sequence to transform your business step-by-step — each stage clearly outlines <strong>What to Do</strong>, <strong>How Velmora Executes It</strong>, and your <strong>Next Recommended Step</strong>.
            </p>
          </div>

          <MasterSequenceBlueprint />
        </div>
      </section>

      {/* Section 3: Our Core Services (Sequential Route Cards) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0879C9]">
                Our Core Services (Sequential Routes)
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-[#061C35] sm:text-4xl">
                5 Dedicated Pillars of Digital Transformation
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Every core service has a dedicated landing page detailing challenges, implementation architecture, and business outcomes.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0879C9] hover:underline"
            >
              View All 15 Service Routes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICES.map((svc, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <article
                  key={svc.slug}
                  className="group relative flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#F8FAFC] p-7 transition-all hover:-translate-y-1 hover:border-[#0879C9] hover:bg-white hover:shadow-xl hover:shadow-slate-200/60"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#061C35] text-[#E5B94F] shadow-sm transition-transform group-hover:scale-105">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold text-slate-500">
                        Route 0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-xl font-bold text-[#061C35]">
                      {svc.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {svc.shortDesc}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4">
                    <Link
                      href={`/services/${svc.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0879C9] group-hover:text-[#061C35]"
                    >
                      Explore Service Route
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Problems We Solve */}
      <section className="border-y border-slate-200 bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0879C9]">
              Problems We Solve
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#061C35] sm:text-4xl">
              Identify Your Bottleneck, Jump Directly to the Solution
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROBLEMS_WE_SOLVE.map((item) => (
              <Link
                key={item.problem}
                href={item.href}
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#0879C9] hover:shadow-md"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Business Problem
                </p>
                <p className="mt-1 font-heading text-base font-bold text-[#061C35]">
                  {item.problem}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">{item.english}</p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-sm font-semibold text-[#0879C9] group-hover:underline">
                    {item.solution}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#0879C9] transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Interactive AI Solutions Studio (10 AI Agents) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0879C9]">
                Interactive AI Solutions Studio
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-[#061C35] sm:text-4xl">
                10 Intelligent AI Agents Ready for Deployment
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Select any AI agent below to inspect its Problem, Solution, Key Features, Workflow, and dedicated route.
              </p>
            </div>
            <Link
              href="/services/ai-solutions-intelligent-agents"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0879C9] hover:underline"
            >
              Explore Full AI Suite
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <AIShowcaseInteractive />
        </div>
      </section>

      {/* Section 6: Industries We Serve */}
      <section className="border-y border-slate-200 bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0879C9]">
              Industries We Serve
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#061C35] sm:text-4xl">
              Tailored Digital &amp; AI Playbooks Across 6 Key Sectors
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#0879C9] hover:shadow-lg"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0879C9]/10 text-[#0879C9]">
                  <Building2 className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-[#061C35] group-hover:text-[#0879C9]">
                  {ind.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{ind.shortDesc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0879C9]">
                  Open Industry Route
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: How We Work (7-Step Process) */}
      <section className="bg-[#061C35] py-16 text-white lg:py-20">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#E5B94F]">
              How We Work
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-white sm:text-4xl">
              Our 7-Step Digital Transformation Process
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xs"
              >
                <span className="font-heading text-2xl font-extrabold text-[#E5B94F]">
                  {item.step}
                </span>
                <h3 className="mt-2 font-heading text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Why Choose Velmora? */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0879C9]">
              Why Choose Velmora?
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#061C35] sm:text-4xl">
              Built for Long-Term Business Growth
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_VELMORA.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5"
              >
                <ShieldCheck className="h-6 w-6 text-[#0879C9]" />
                <h3 className="mt-3 font-heading text-base font-bold text-[#061C35]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: Portfolio & Case Studies */}
      <section className="border-y border-slate-200 bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0879C9]">
                Portfolio &amp; Solution Blueprints
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-[#061C35] sm:text-4xl">
                Featured Demos &amp; Architecture Showcases
              </h2>
            </div>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0879C9] hover:underline"
            >
              View All Showcases
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#0879C9]">{cs.category}</span>
                    <span className="rounded-full bg-[#E5B94F]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#061C35]">
                      {cs.statusLabel}
                    </span>
                  </div>
                  <h3 className="mt-3 font-heading text-lg font-bold text-[#061C35]">
                    {cs.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{cs.summary}</p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {cs.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10: Free Consultation Banner + Lead Capture */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-[#061C35] p-8 text-white shadow-2xl lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E5B94F]/15 px-3 py-1 text-xs font-semibold text-[#E5B94F]">
                <Workflow className="h-3.5 w-3.5" />
                Free Business Consultation
              </div>
              <h2 className="mt-4 font-heading text-3xl font-bold text-white sm:text-4xl">
                Let&apos;s Build Your Next Growth Together
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Automate your business, improve customer experience and unlock new growth opportunities.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <Layers className="h-4 w-4" />
                  Full Contact Page
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 text-slate-900 lg:col-span-6">
              <h3 className="font-heading text-xl font-bold text-[#061C35]">
                Book a Free Business Consultation
              </h3>
              <p className="mt-1 mb-5 text-xs text-slate-500">
                CRM-ready enquiry form ({SITE_CONFIG.crmTarget} compatible).
              </p>
              <ConsultationForm compact />
            </div>
          </div>
        </div>
      </section>

      {/* Section 11: FAQ */}
      <section className="border-t border-slate-200 bg-[#F8FAFC] py-16 lg:py-20" aria-labelledby="home-faq-heading">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0879C9]">
              Frequently Asked Questions
            </p>
            <h2 id="home-faq-heading" className="mt-2 font-heading text-3xl font-bold text-[#061C35]">
              Clear Answers Before You Start
            </h2>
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
        </div>
      </section>
    </div>
  );
}
