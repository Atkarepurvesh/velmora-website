"use client";

import { useState, useRef } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { AI_SOLUTIONS, CORE_SERVICES, SITE_CONFIG } from "@/data/velmoraData";

interface ConsultationFormProps {
  defaultService?: string;
  compact?: boolean;
}

export function ConsultationForm({ defaultService = "", compact = false }: ConsultationFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [waUrl, setWaUrl] = useState(SITE_CONFIG.whatsappUrl);
  const [emailSent, setEmailSent] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    service: defaultService,
    message: "",
  });

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(":invalid") as HTMLElement | null;
      firstInvalid?.focus();
      setTouched({
        fullName: true,
        email: true,
        phone: true,
        service: true,
      });
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Unable to submit your enquiry right now.");
      }

      setWaUrl(data.whatsappUrl || SITE_CONFIG.whatsappUrl);
      setEmailSent(Boolean(data.emailSent));
      setStatus("success");
      setFormData({
        fullName: "",
        companyName: "",
        email: "",
        phone: "",
        service: defaultService,
        message: "",
      });
      setTouched({});
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again or reach us directly on WhatsApp.");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center"
      >
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
        <h3 className="mt-3 font-heading text-lg font-bold text-[#061C35]">
          Consultation Request Received
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          {emailSent
            ? "Your enquiry details have been emailed to our team. You can also send them directly on WhatsApp for an instant response:"
            : "Your enquiry is ready! Click below to send all your filled details directly to our WhatsApp for an instant response:"}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4" />
            Send Details on WhatsApp Now
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="rounded-xl bg-[#061C35] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0d2b4e]"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4"
      aria-label="Book a Free Business Consultation"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="velmora-name" className="block text-sm font-medium text-[#061C35]">
            Full Name <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input
            id="velmora-name"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={formData.fullName}
            onBlur={() => handleBlur("fullName")}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="Your full name"
            className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 ${
              touched.fullName && !formData.fullName.trim()
                ? "border-red-600"
                : "border-slate-300 focus:border-[#0879C9]"
            }`}
          />
        </div>

        <div>
          <label htmlFor="velmora-company" className="block text-sm font-medium text-[#061C35]">
            Company / Business Name
          </label>
          <input
            id="velmora-company"
            name="companyName"
            type="text"
            autoComplete="organization"
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
            placeholder="Company name"
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#0879C9]"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="velmora-email" className="block text-sm font-medium text-[#061C35]">
            Work Email <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input
            id="velmora-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            spellCheck={false}
            autoCapitalize="none"
            value={formData.email}
            onBlur={() => handleBlur("email")}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="you@company.com"
            className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 ${
              touched.email && !formData.email.includes("@")
                ? "border-red-600"
                : "border-slate-300 focus:border-[#0879C9]"
            }`}
          />
        </div>

        <div>
          <label htmlFor="velmora-phone" className="block text-sm font-medium text-[#061C35]">
            Phone / WhatsApp <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input
            id="velmora-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={formData.phone}
            onBlur={() => handleBlur("phone")}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 98XXXXXXXX"
            className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 ${
              touched.phone && !formData.phone.trim()
                ? "border-red-600"
                : "border-slate-300 focus:border-[#0879C9]"
            }`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="velmora-service" className="block text-sm font-medium text-[#061C35]">
          Select Your Service <span aria-hidden="true" className="text-red-600">*</span>
        </label>
        <select
          id="velmora-service"
          name="service"
          required
          value={formData.service}
          onBlur={() => handleBlur("service")}
          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
          className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-base text-slate-900 ${
            touched.service && !formData.service
              ? "border-red-600"
              : "border-slate-300 focus:border-[#0879C9]"
          }`}
        >
          <option value="">-- Choose a Velmora Service --</option>
          <optgroup label="Core Services">
            {CORE_SERVICES.map((svc) => (
              <option key={svc.slug} value={svc.title}>
                {svc.title}
              </option>
            ))}
          </optgroup>
          <optgroup label="AI Solutions">
            {AI_SOLUTIONS.map((ai) => (
              <option key={ai.slug} value={ai.title}>
                {ai.title}
              </option>
            ))}
          </optgroup>
        </select>
      </div>

      <div>
        <label htmlFor="velmora-message" className="block text-sm font-medium text-[#061C35]">
          Business Requirement / Goals
        </label>
        <textarea
          id="velmora-message"
          name="message"
          rows={compact ? 3 : 4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell us about your current workflow, website needs, or AI automation goals..."
          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#0879C9]"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm font-medium text-red-600">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0879C9] px-5 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#0663A6] disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {status === "submitting" ? "Submitting Enquiry..." : "Submit Enquiry"}
      </button>
    </form>
  );
}
