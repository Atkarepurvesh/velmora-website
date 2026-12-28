import type { Metadata } from "next";
import { ServicesExplorer } from "@/components/ServicesExplorer";
import { MasterSequenceBlueprint } from "@/components/MasterSequenceBlueprint";

export const metadata: Metadata = {
  title: "Services & AI Solutions",
  description:
    "Explore Velmora's 5 core digital transformation categories and 10 specialized AI automation solutions.",
};

export default function ServicesPage() {
  return (
    <div className="bg-[#F8FAFC] py-14 lg:py-20">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0879C9]">
            Velmora Service Catalogue
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#061C35] sm:text-5xl">
            Digital Transformation &amp; AI Solutions
          </h1>
          <p className="mt-4 text-base text-slate-600">
            Every Velmora service has a dedicated landing page detailing business challenges, architecture, integrations, and measurable outcomes.
          </p>
        </div>

        <div className="mt-10">
          <ServicesExplorer />
        </div>

        <div className="mt-20 border-t border-slate-200 pt-14">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0879C9]">
              Recommended Execution Order
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#061C35] sm:text-4xl">
              Step 01 → Step 15: Complete Business Growth Sequence
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Follow this exact order to take your business from legal foundation to 24/7 AI automation and global export growth.
            </p>
          </div>
          <MasterSequenceBlueprint />
        </div>
      </div>
    </div>
  );
}
