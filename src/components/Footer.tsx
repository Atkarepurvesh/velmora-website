import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CORE_SERVICES, INDUSTRIES, SITE_CONFIG } from "@/data/velmoraData";
import { VelmoraLogo } from "./VelmoraLogo";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#061C35] text-slate-300">
      <div className="mx-auto w-full px-4 py-14 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Intro */}
          <div>
            <Link href="/" className="inline-block transition-opacity hover:opacity-90">
              <VelmoraLogo variant="light" showTagline />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Digital Transformation &amp; AI Automation Solutions. Helping businesses digitize operations, deploy intelligent AI agents, capture quality leads, and expand globally.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-500"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-lg border border-[#E5B94F]/50 px-3 py-1.5 text-xs font-semibold text-[#E5B94F] transition-colors hover:bg-[#E5B94F] hover:text-[#061C35]"
              >
                Book Consultation
              </Link>
            </div>
          </div>

          {/* Major Services */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#E5B94F]">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CORE_SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#E5B94F]">
              Industries We Serve
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {INDUSTRIES.map((ind) => (
                <li key={ind.slug}>
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {ind.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Important Links */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#E5B94F]">
              Contact &amp; Links
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B94F]" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B94F]" />
                <span>{SITE_CONFIG.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B94F]" />
                <span className="text-xs leading-relaxed text-slate-400">
                  {SITE_CONFIG.officeAddress}
                </span>
              </li>
            </ul>

            <div className="mt-5 grid grid-cols-2 gap-2 border-t border-slate-800 pt-4 text-xs">
              <Link href="/about-us" className="hover:text-white">About Us</Link>
              <Link href="/our-process" className="hover:text-white">Our Process</Link>
              <Link href="/case-studies" className="hover:text-white">Case Studies</Link>
              <Link href="/catalogue" className="hover:text-white">2-Page Catalogue</Link>
              <Link href="/blog" className="hover:text-white">Blog &amp; Insights</Link>
              <Link href="/faq" className="hover:text-white">FAQ</Link>
              <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
              <Link href="/terms-and-conditions" className="hover:text-white">Terms &amp; Conditions</Link>
              <Link href="/refund-policy" className="hover:text-white">Refund Policy</Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 {SITE_CONFIG.brandName} — Digital Transformation &amp; AI Automation Solutions. All rights reserved.</p>
          <p>CRM Integration Ready: {SITE_CONFIG.crmTarget}</p>
        </div>
      </div>
    </footer>
  );
}
