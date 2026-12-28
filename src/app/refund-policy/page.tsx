import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/velmoraData";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Refund Policy for Velmora Digital Transformation & AI Automation Solutions.",
};

export default function RefundPolicyPage() {
  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-heading text-3xl font-bold text-[#061C35]">Refund Policy</h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
          <p>
            {SITE_CONFIG.brandName} delivers milestone-based custom software, website development, AI automation, and business compliance services.
          </p>
          <p>
            Refund eligibility, milestone cancellations, and government/third-party fee exclusions are defined in your project&apos;s signed service agreement. For billing support, contact {SITE_CONFIG.email}.
          </p>
        </div>
      </div>
    </div>
  );
}
