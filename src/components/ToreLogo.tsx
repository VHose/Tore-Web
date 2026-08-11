"use client";

import React from "react";

interface ToreLogoProps {
  className?: string;
  showText?: boolean;
  textClassName?: string;
  iconOnly?: boolean;
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}

export default function ToreLogo({
  className = "",
  showText = true,
  textClassName = "",
  iconOnly = false,
  variant = "light",
  size = "md",
}: ToreLogoProps) {
  // Color configuration based on background variant
  const isDark = variant === "dark";
  const brandTextColor = isDark ? "text-white" : "text-[#0B2136]";
  const taglineTextColor = isDark ? "text-white/90" : "text-[#0B2136]/80";

  // Size configurations for the exact logo icon image
  const iconSizes = {
    sm: "w-8 h-8 rounded-lg",
    md: "w-10 h-10 sm:w-11 sm:h-11 rounded-xl",
    lg: "w-14 h-14 rounded-2xl",
  };

  const titleSizes = {
    sm: "text-xl",
    md: "text-2xl sm:text-3xl",
    lg: "text-4xl",
  };

  const taglineSizes = {
    sm: "text-[6.5px]",
    md: "text-[7.5px] sm:text-[9px]",
    lg: "text-[11px]",
  };

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 ${className}`}>
      {/* Exact User Uploaded TORE Icon Image */}
      <div className="relative shrink-0 flex items-center justify-center overflow-hidden rounded-xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/tore-icon.jpg"
          alt="TORE Icon"
          className={`${iconSizes[size]} object-cover shadow-sm select-none`}
        />
      </div>

      {/* Brand Text: TORE + Tagline */}
      {showText && !iconOnly && (
        <div className={`flex flex-col justify-center leading-none ${textClassName}`}>
          {/* TORE Title */}
          <span
            className={`font-heading font-black italic tracking-wider leading-none ${titleSizes[size]} ${brandTextColor}`}
          >
            TORE
          </span>

          {/* Tagline */}
          <div
            className={`font-bold italic uppercase tracking-wider leading-tight mt-1 flex flex-col ${taglineSizes[size]} ${taglineTextColor}`}
          >
            <span>TERRITORY OWNERSHIP</span>
            <span>&amp; RUNNING EXPERIENCE</span>
          </div>
        </div>
      )}
    </div>
  );
}


