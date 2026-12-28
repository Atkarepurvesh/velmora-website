import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactFormClient } from "@/components/ContactFormClient";
import { ConsultationForm } from "@/components/ConsultationForm";
import { SITE_CONFIG } from "@/data/velmoraData";

export const metadata: Metadata = {
  title: "Contact Us & Book Free Consultation",
  description:
    "Book a free business consultation with Velmora for AI automation, WhatsApp bots, website development, export growth, or custom software.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#F8FAFC] py-14 lg:py-20">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0879C9]">
            Contact Velmora
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#061C35] sm:text-5xl">
            Book a Free Business Consultation
          </h1>
          <p className="mt-4 text-base text-slate-600">
            Share your business goals and our team will prepare a practical digital transformation and AI automation roadmap.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Left: Contact Info & Lead Flow */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-[#061C35] p-6 text-white">
              <h2 className="font-heading text-xl font-bold text-[#E5B94F]">
                Direct Channels
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-slate-200">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#E5B94F]" />
                  <div>
                    <p className="font-semibold text-white">{SITE_CONFIG.phoneDisplay}</p>
                    <p className="text-xs text-slate-400">
                      (From catalogue — verify official number &amp; email before publishing)
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#E5B94F]" />
                  <span>{SITE_CONFIG.email}</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E5B94F]" />
                  <span>{SITE_CONFIG.officeAddress}</span>
                </li>
              </ul>

              <div className="mt-6">
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp Now
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#061C35]">
                Automated Lead Pipeline ({SITE_CONFIG.crmTarget} Ready)
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Website Visitor → Enquiry Form / WhatsApp / AI Chatbot → Lead Capture → CRM Database → AI Lead Qualification → Sales Executive Assignment → Follow-up → Conversion.
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <h2 className="font-heading text-2xl font-bold text-[#061C35]">
              Submit Your Enquiry
            </h2>
            <p className="mt-1 mb-6 text-sm text-slate-600">
              Select your service and tell us what you want to automate or build.
            </p>
            <Suspense fallback={<ConsultationForm />}>
              <ContactFormClient />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
