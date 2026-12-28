import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/velmoraData";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for Velmora Digital Transformation & AI Automation Solutions.",
};

export default function TermsPage() {
  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-heading text-3xl font-bold text-[#061C35]">Terms &amp; Conditions</h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
          <p>
            By accessing the {SITE_CONFIG.brandName} website, you agree to use our digital resources, service descriptions, and demo concepts for lawful business evaluation purposes.
          </p>
          <h2 className="pt-2 font-heading text-lg font-bold text-[#061C35]">Service Scope &amp; Proposals</h2>
          <p>
            All project timelines, deliverables, AI integrations, and compliance filings are governed by the mutually signed statement of work (SOW) or service agreement issued after consultation.
          </p>
        </div>
      </div>
    </div>
  );
}
