"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Sparkles } from "lucide-react";

interface SequenceStep {
  step: string;
  phase: string;
  title: string;
  slug: string;
  whatToDo: string;
  howVelmoraExecutes: string;
  nextStepHint: string;
}

const MASTER_SEQUENCE: SequenceStep[] = [
  {
    step: "01",
    phase: "Phase 1: Foundation",
    title: "Business Registration & Compliance",
    slug: "business-registration-compliance",
    whatToDo: "Establish full legal & trade compliance (MCA incorporation, DSC, Startup India, GeM onboarding, and Export IEC/AD Code).",
    howVelmoraExecutes: "Velmora verifies your KYC and trade documentation and completes filings across government and export portals.",
    nextStepHint: "Next → Step 02: Launch your official Corporate Website & Digital Catalogue.",
  },
  {
    step: "02",
    phase: "Phase 2: Digital Presence",
    title: "Website & Digital Solutions",
    slug: "website-development",
    whatToDo: "Replace static PDFs with a fast, SEO-ready corporate website, e-commerce store, or interactive digital product catalogue.",
    howVelmoraExecutes: "We engineer searchable web pages, Google Business Profile optimization, and conversion-focused quote forms.",
    nextStepHint: "Next → Step 03: Deploy Custom CRM & Workflow Automation to manage leads.",
  },
  {
    step: "03",
    phase: "Phase 3: Core Automation",
    title: "Business Automation & Custom Software",
    slug: "custom-software-development",
    whatToDo: "Eliminate manual spreadsheets with a centralized CRM, ERP modules, and Syntrixa360-ready workflow automation.",
    howVelmoraExecutes: "Velmora connects your sales pipeline, inventory, billing, and API integrations into one unified operational dashboard.",
    nextStepHint: "Next → Step 04: Add an AI Chatbot to engage website visitors 24/7.",
  },
  {
    step: "04",
    phase: "Phase 4: AI Lead Capture",
    title: "AI Chatbot Development",
    slug: "ai-chatbot-development",
    whatToDo: "Deploy a 24/7 intelligent website assistant that answers visitor questions and captures qualified leads.",
    howVelmoraExecutes: "Trained on your services, FAQs, and product catalogue, the chatbot captures contact details directly into your CRM.",
    nextStepHint: "Next → Step 05: Automate WhatsApp enquiries with WhatsApp Automation.",
  },
  {
    step: "05",
    phase: "Phase 4: AI Lead Capture",
    title: "WhatsApp Automation",
    slug: "whatsapp-automation",
    whatToDo: "Automate instant WhatsApp replies, digital catalogue sharing, lead qualification, and follow-up reminders.",
    howVelmoraExecutes: "Using the official WhatsApp Business API, we build automated qualification flows with seamless human-agent handover.",
    nextStepHint: "Next → Step 06: Connect an AI Voice Agent to handle business calls 24/7.",
  },
  {
    step: "06",
    phase: "Phase 4: AI Lead Capture",
    title: "AI Voice Agent",
    slug: "ai-voice-agent",
    whatToDo: "Handle inbound and outbound business calls around the clock so high-intent phone enquiries are never missed.",
    howVelmoraExecutes: "Natural-sounding AI voice agents qualify caller requirements, schedule consultations, and log structured summaries in CRM.",
    nextStepHint: "Next → Step 07: Activate an AI Sales Agent to score and close leads.",
  },
  {
    step: "07",
    phase: "Phase 5: Sales & Support AI",
    title: "AI Sales Agent",
    slug: "ai-sales-agent",
    whatToDo: "Score incoming leads automatically, send personalized follow-ups, and book qualified demos for your sales executives.",
    howVelmoraExecutes: "The AI Sales Agent evaluates budget, industry, and urgency, triggering tailored nurture sequences and calendar links.",
    nextStepHint: "Next → Step 08: Deploy an AI Customer Support Agent for instant ticket resolution.",
  },
  {
    step: "08",
    phase: "Phase 5: Sales & Support AI",
    title: "AI Customer Support Agent",
    slug: "ai-customer-support-agent",
    whatToDo: "Resolve order status checks, policy questions, and routine support tickets without overloading your human staff.",
    howVelmoraExecutes: "Retrieves verified order/policy data for instant resolution and escalates complex tickets with full conversation context.",
    nextStepHint: "Next → Step 09: Enable an AI Email Assistant for B2B inboxes and export RFQs.",
  },
  {
    step: "09",
    phase: "Phase 5: Sales & Support AI",
    title: "AI Email Assistant",
    slug: "ai-email-assistant",
    whatToDo: "Categorize daily B2B enquiries, vendor threads, and export RFQs while drafting fast, accurate responses.",
    howVelmoraExecutes: "Monitors incoming inboxes, extracts key buyer requirements, and prepares template-aligned replies across time zones.",
    nextStepHint: "Next → Step 10: Eliminate manual PDF data entry with an AI Document Assistant.",
  },
  {
    step: "10",
    phase: "Phase 6: Internal Intelligence",
    title: "AI Document Assistant",
    slug: "ai-document-assistant",
    whatToDo: "Automate data extraction from invoices, purchase orders, contracts, and compliance PDFs.",
    howVelmoraExecutes: "Parses uploaded documents into structured fields and syncs verified data directly into your ERP, CRM, or spreadsheets.",
    nextStepHint: "Next → Step 11: Centralize company SOPs into an AI Knowledge Base (RAG / MCP).",
  },
  {
    step: "11",
    phase: "Phase 6: Internal Intelligence",
    title: "AI Knowledge Base — RAG / MCP",
    slug: "ai-knowledge-base",
    whatToDo: "Transform scattered PDFs and shared drives into a private, source-cited internal AI knowledge assistant.",
    howVelmoraExecutes: "Velmora indexes approved company documents using RAG and MCP architecture so staff get instant, cited answers.",
    nextStepHint: "Next → Step 12: Add an AI Meeting Assistant for automated call summaries.",
  },
  {
    step: "12",
    phase: "Phase 6: Internal Intelligence",
    title: "AI Meeting Assistant",
    slug: "ai-meeting-assistant",
    whatToDo: "Automatically capture structured summaries, client requirements, and action items after every meeting.",
    howVelmoraExecutes: "Processes meeting transcripts to extract decisions, owners, and next steps, syncing them directly to your CRM.",
    nextStepHint: "Next → Step 13: Boost order value with an AI Recommendation Engine.",
  },
  {
    step: "13",
    phase: "Phase 7: Revenue Scale",
    title: "AI Recommendation Engine",
    slug: "ai-recommendation-engine",
    whatToDo: "Guide e-commerce and B2B catalogue buyers to the exact SKU, formulation, or complementary service they need.",
    howVelmoraExecutes: "Matches buyer intent and technical specs against your catalogue to surface personalized recommendations in real time.",
    nextStepHint: "Next → Step 14: Unify all agents under the Full AI Solutions Suite.",
  },
  {
    step: "14",
    phase: "Phase 7: Revenue Scale",
    title: "AI Solutions & Intelligent Agents (Full Suite)",
    slug: "ai-solutions-intelligent-agents",
    whatToDo: "Orchestrate chatbots, voice, sales, support, and RAG agents into one cohesive, measurable AI ecosystem.",
    howVelmoraExecutes: "Velmora configures cross-agent guardrails, analytics, and Syntrixa360 synchronization for enterprise reliability.",
    nextStepHint: "Next → Step 15: Enter global markets with Export & B2B Growth Solutions.",
  },
  {
    step: "15",
    phase: "Phase 7: Global Expansion",
    title: "Export & B2B Growth Solutions",
    slug: "export-buyer-research",
    whatToDo: "Identify verified international importers, optimize B2B marketplace profiles, and scale global export revenue.",
    howVelmoraExecutes: "Combines HS-code buyer intelligence, digital product catalogues, and multi-timezone AI outreach for global B2B growth.",
    nextStepHint: "Complete: Your business is now 100% digitized, AI-automated, and globally scalable.",
  },
];

const PHASES = [
  "All 15 Steps",
  "Phase 1: Foundation",
  "Phase 2: Digital Presence",
  "Phase 3: Core Automation",
  "Phase 4: AI Lead Capture",
  "Phase 5: Sales & Support AI",
  "Phase 6: Internal Intelligence",
  "Phase 7: Revenue Scale",
  "Phase 7: Global Expansion",
];

export function MasterSequenceBlueprint() {
  const [selectedPhase, setSelectedPhase] = useState("All 15 Steps");

  const visibleSteps =
    selectedPhase === "All 15 Steps"
      ? MASTER_SEQUENCE
      : MASTER_SEQUENCE.filter((s) => s.phase === selectedPhase);

  return (
    <div className="mt-10">
      {/* Phase Filter Pills */}
      <div className="flex flex-wrap gap-2.5">
        {PHASES.map((phase) => {
          const active = phase === selectedPhase;
          return (
            <button
              key={phase}
              type="button"
              onClick={() => setSelectedPhase(phase)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                active
                  ? "bg-[#061C35] text-[#E5B94F] shadow-md ring-1 ring-[#E5B94F]/40"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-[#0879C9] hover:text-[#061C35]"
              }`}
            >
              {phase}
            </button>
          );
        })}
      </div>

      {/* Spacious 3-Column At-a-Glance Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visibleSteps.map((item) => (
          <article
            key={item.step}
            className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0879C9] hover:shadow-xl hover:shadow-slate-200/60"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#061C35] to-[#0D2E54] font-heading text-lg font-extrabold text-[#E5B94F] shadow-sm">
                  {item.step}
                </span>
                <span className="rounded-full bg-[#0879C9]/10 px-3 py-1 text-xs font-bold text-[#0879C9]">
                  {item.phase}
                </span>
              </div>

              <h3 className="mt-5 font-heading text-2xl font-bold leading-snug text-[#061C35]">
                {item.title}
              </h3>

              <div className="mt-4 space-y-3">
                <div className="rounded-2xl bg-[#F8FAFC] p-4">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#061C35]">
                    <Compass className="h-4 w-4 text-[#0879C9]" />
                    What to Do
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {item.whatToDo}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F8FAFC] p-4">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#061C35]">
                    <Sparkles className="h-4 w-4 text-[#E5B94F]" />
                    How Velmora Executes
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {item.howVelmoraExecutes}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4">
              <p className="flex items-start gap-2 text-xs font-medium text-emerald-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{item.nextStepHint}</span>
              </p>
              <Link
                href={`/services/${item.slug}`}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#061C35] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0879C9]"
              >
                Open Step {item.step} Details
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
