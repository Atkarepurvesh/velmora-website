import React from "react";

interface VelmoraLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
}

export function VelmoraLogo({
  variant = "dark",
  showTagline = false,
  className = "",
}: VelmoraLogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-[#061C35]";
  const subColor = variant === "light" ? "text-slate-300" : "text-slate-500";

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-sm"
      >
        <defs>
          <linearGradient id="velmora-bg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#061C35" />
            <stop offset="100%" stopColor="#0B2F59" />
          </linearGradient>
          <linearGradient id="velmora-gold" x1="8" y1="8" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5D06B" />
            <stop offset="100%" stopColor="#D4A12A" />
          </linearGradient>
          <linearGradient id="velmora-blue" x1="20" y1="8" x2="33" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0879C9" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="38" height="38" rx="10" fill="url(#velmora-bg)" stroke="#E5B94F" strokeOpacity="0.35" strokeWidth="1.2" />
        {/* Left ascending wing of V */}
        <path d="M9.5 11.5L18.2 29.5H21.8L14.8 11.5H9.5Z" fill="url(#velmora-gold)" />
        {/* Right neural/growth wing of V */}
        <path d="M25.2 11.5L18.2 29.5H21.8L30.5 11.5H25.2Z" fill="url(#velmora-blue)" />
        {/* AI Spark node */}
        <circle cx="29.5" cy="10.5" r="2.2" fill="#E5B94F" />
      </svg>

      <span className="flex flex-col leading-none">
        <span className={`font-heading text-xl font-extrabold tracking-tight ${textColor}`}>
          Velmora
        </span>
        {showTagline && (
          <span className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${subColor}`}>
            AI &amp; Digital Growth
          </span>
        )}
      </span>
    </span>
  );
}
