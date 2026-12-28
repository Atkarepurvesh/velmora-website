"use client";

import { Download, Printer } from "lucide-react";

export function CataloguePrintButton() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href="/velmora-2-page-catalogue.pdf"
        download="Velmora-2-Page-Catalogue.pdf"
        className="inline-flex items-center gap-2 rounded-xl bg-[#E5B94F] px-5 py-3 text-sm font-bold text-[#061C35] shadow-lg transition-colors hover:bg-[#d4a63b]"
      >
        <Download className="h-4 w-4" />
        Download 2-Page PDF
      </a>
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-[#061C35] transition-colors hover:border-[#0879C9] hover:text-[#0879C9]"
      >
        <Printer className="h-4 w-4" />
        Print
      </button>
    </div>
  );
}
