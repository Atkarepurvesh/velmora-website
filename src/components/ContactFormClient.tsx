"use client";

import { useSearchParams } from "next/navigation";
import { ConsultationForm } from "./ConsultationForm";

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const service = searchParams.get("service") ?? "";
  return <ConsultationForm defaultService={service} />;
}
