import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/velmoraData";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Velmora Digital Transformation & AI Automation Solutions.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-heading text-3xl font-bold text-[#061C35]">Privacy Policy</h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
          <p>
            {SITE_CONFIG.brandName} respects your privacy and is committed to protecting the business and personal information you share through our consultation and enquiry forms.
          </p>
          <h2 className="pt-2 font-heading text-lg font-bold text-[#061C35]">Information We Collect</h2>
          <p>
            When you submit an enquiry or request a demo, we collect your name, company name, email address, phone/WhatsApp number, and project requirements solely to respond to your consultation request and manage our CRM pipeline.
          </p>
          <h2 className="pt-2 font-heading text-lg font-bold text-[#061C35]">Contact</h2>
          <p>
            For privacy questions, contact us at {SITE_CONFIG.email} or {SITE_CONFIG.phoneDisplay}.
          </p>
        </div>
      </div>
    </div>
  );
}
