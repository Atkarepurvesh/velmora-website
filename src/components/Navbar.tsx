"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { CORE_SERVICES, INDUSTRIES } from "@/data/velmoraData";
import { VelmoraLogo } from "./VelmoraLogo";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex w-full items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-10 xl:px-14">
        <Link href="/" className="transition-opacity hover:opacity-90">
          <VelmoraLogo variant="dark" showTagline />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            aria-current={isActive("/") ? "page" : undefined}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive("/")
                ? "bg-[#061C35]/5 font-semibold text-[#0879C9]"
                : "text-slate-700 hover:bg-slate-100 hover:text-[#061C35]"
            }`}
          >
            Home
          </Link>

          <Link
            href="/about-us"
            aria-current={isActive("/about-us") ? "page" : undefined}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive("/about-us")
                ? "bg-[#061C35]/5 font-semibold text-[#0879C9]"
                : "text-slate-700 hover:bg-slate-100 hover:text-[#061C35]"
            }`}
          >
            About
          </Link>

          {/* Services Dropdown */}
          <div className="group relative">
            <Link
              href="/services"
              aria-current={isActive("/services") ? "page" : undefined}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive("/services")
                  ? "bg-[#061C35]/5 font-semibold text-[#0879C9]"
                  : "text-slate-700 hover:bg-slate-100 hover:text-[#061C35]"
              }`}
            >
              Services
              <ChevronDown className="h-4 w-4 text-slate-400 transition-transform group-hover:rotate-180" />
            </Link>
            <div className="invisible absolute left-0 top-full z-50 w-72 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
              <ul className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                {CORE_SERVICES.map((svc) => (
                  <li key={svc.slug}>
                    <Link
                      href={`/services/${svc.slug}`}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0879C9]"
                    >
                      <span className="font-medium text-[#061C35]">{svc.title}</span>
                    </Link>
                  </li>
                ))}
                <li className="mt-1 border-t border-slate-100 pt-1">
                  <Link
                    href="/services"
                    className="block rounded-lg px-3 py-2 text-xs font-semibold text-[#0879C9] hover:bg-slate-50"
                  >
                    View All Services & 10 AI Solutions →
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Industries Dropdown */}
          <div className="group relative">
            <Link
              href="/industries"
              aria-current={isActive("/industries") ? "page" : undefined}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive("/industries")
                  ? "bg-[#061C35]/5 font-semibold text-[#0879C9]"
                  : "text-slate-700 hover:bg-slate-100 hover:text-[#061C35]"
              }`}
            >
              Industries
              <ChevronDown className="h-4 w-4 text-slate-400 transition-transform group-hover:rotate-180" />
            </Link>
            <div className="invisible absolute left-0 top-full z-50 w-64 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
              <ul className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                {INDUSTRIES.map((ind) => (
                  <li key={ind.slug}>
                    <Link
                      href={`/industries/${ind.slug}`}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-[#061C35] transition-colors hover:bg-slate-50 hover:text-[#0879C9]"
                    >
                      {ind.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Link
            href="/our-process"
            aria-current={isActive("/our-process") ? "page" : undefined}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive("/our-process")
                ? "bg-[#061C35]/5 font-semibold text-[#0879C9]"
                : "text-slate-700 hover:bg-slate-100 hover:text-[#061C35]"
            }`}
          >
            Our Process
          </Link>

          <Link
            href="/case-studies"
            aria-current={isActive("/case-studies") ? "page" : undefined}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive("/case-studies")
                ? "bg-[#061C35]/5 font-semibold text-[#0879C9]"
                : "text-slate-700 hover:bg-slate-100 hover:text-[#061C35]"
            }`}
          >
            Portfolio
          </Link>

          <Link
            href="/catalogue"
            aria-current={isActive("/catalogue") ? "page" : undefined}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive("/catalogue")
                ? "bg-[#061C35]/5 font-semibold text-[#0879C9]"
                : "text-slate-700 hover:bg-slate-100 hover:text-[#061C35]"
            }`}
          >
            2-Page Catalogue
          </Link>

          <Link
            href="/contact"
            aria-current={isActive("/contact") ? "page" : undefined}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive("/contact")
                ? "bg-[#061C35]/5 font-semibold text-[#0879C9]"
                : "text-slate-700 hover:bg-slate-100 hover:text-[#061C35]"
            }`}
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden rounded-lg bg-[#0879C9] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0663A6] sm:inline-flex"
          >
            Book Consultation
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile Navigation"
          className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden"
        >
          <ul className="space-y-1">
            {[
              { href: "/", label: "Home" },
              { href: "/about-us", label: "About Us" },
              { href: "/services", label: "Services & AI Solutions" },
              { href: "/industries", label: "Industries" },
              { href: "/our-process", label: "Our Process" },
              { href: "/case-studies", label: "Portfolio & Case Studies" },
              { href: "/catalogue", label: "2-Page Business Catalogue" },
              { href: "/blog", label: "Blog & Insights" },
              { href: "/faq", label: "FAQ" },
              { href: "/contact", label: "Contact Us" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive(item.href)
                      ? "bg-[#061C35] text-white"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-slate-100 pt-4">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block w-full rounded-lg bg-[#0879C9] px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Book Free Consultation
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
