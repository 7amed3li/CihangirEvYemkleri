"use client";

import React from "react";
import {
  TR, GB, SA, RU, IR, FR, DE, IT, ES, CN, US, EU,
} from "country-flag-icons/react/3x2";

/**
 * Renders an SVG country flag for the codes this site actually uses
 * (ten locales plus the currency switcher). Named imports keep the
 * other ~250 flags out of the browser bundle.
 */
const FLAGS: Record<string, React.ComponentType<{ width: number; height: number; className?: string }>> = {
  TR, GB, SA, RU, IR, FR, DE, IT, ES, CN, US, EU,
};

interface FlagIconProps {
  country: string;
  size?: number;
  className?: string;
}

export default function FlagIcon({ country, size = 18, className = "" }: FlagIconProps) {
  const FlagComponent = FLAGS[country.toUpperCase()];

  if (!FlagComponent) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="#D5CFBC"
        strokeWidth="1.5"
        className={`shrink-0 ${className}`}
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10A15 15 0 0 1 8 12 15 15 0 0 1 12 2z" />
      </svg>
    );
  }

  return (
    <span
      className={`inline-flex items-center overflow-hidden shrink-0 ${className}`}
      style={{
        width: size * 1.4,
        height: size,
        borderRadius: "3px",
        boxShadow: "0 0 0 1px rgba(0,0,0,0.1)",
      }}
      aria-hidden="true"
    >
      <FlagComponent width={size * 1.4} height={size} className="w-full h-full object-cover" />
    </span>
  );
}
