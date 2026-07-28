"use client";

import React from "react";

interface ToreLogoProps {
  className?: string;
  showText?: boolean;
  textClassName?: string;
  iconOnly?: boolean;
}

export default function ToreLogo({
  className = "",
  showText = true,
  textClassName = "",
  iconOnly = false,
}: ToreLogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Visual Logo Graphic */}
      <div className="relative shrink-0 flex items-center justify-center">
        <svg
          viewBox="0 0 200 160"
          className="w-10 h-9 sm:w-11 sm:h-10 drop-shadow-sm"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="mapMeshGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#84CC16" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="trackGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF5500" />
              <stop offset="100%" stopColor="#FF7700" />
            </linearGradient>
          </defs>

          {/* Left Folded Map Mesh */}
          <polygon
            points="25,45 85,35 75,125 15,115"
            fill="url(#mapMeshGrad)"
            stroke="#65A30D"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Inner mesh lines left */}
          <path d="M 25 45 L 75 125 M 15 115 L 85 35 M 20 80 L 80 80 M 50 40 L 45 120" stroke="#65A30D" strokeWidth="1.5" opacity="0.7" />
          
          {/* Right Folded Map Mesh */}
          <polygon
            points="115,35 175,45 185,115 125,125"
            fill="url(#mapMeshGrad)"
            stroke="#65A30D"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Inner mesh lines right */}
          <path d="M 115 35 L 185 115 M 125 125 L 175 45 M 120 80 L 180 80 M 145 40 L 155 120" stroke="#65A30D" strokeWidth="1.5" opacity="0.7" />

          {/* Center Connecting Bridge Lines */}
          <path d="M 85 35 L 115 35 M 75 125 L 125 125 M 80 80 L 120 80" stroke="#65A30D" strokeWidth="2" strokeDasharray="3 3" opacity="0.8" />

          {/* Grid Node Dots (Green) */}
          <circle cx="25" cy="45" r="3.5" fill="#4D7C0F" />
          <circle cx="85" cy="35" r="3.5" fill="#4D7C0F" />
          <circle cx="75" cy="125" r="3.5" fill="#4D7C0F" />
          <circle cx="15" cy="115" r="3.5" fill="#4D7C0F" />
          <circle cx="50" cy="80" r="3.5" fill="#4D7C0F" />
          
          <circle cx="115" cy="35" r="3.5" fill="#4D7C0F" />
          <circle cx="175" cy="45" r="3.5" fill="#4D7C0F" />
          <circle cx="185" cy="115" r="3.5" fill="#4D7C0F" />
          <circle cx="125" cy="125" r="3.5" fill="#4D7C0F" />
          <circle cx="150" cy="80" r="3.5" fill="#4D7C0F" />

          {/* Orange Curved Running Track Path */}
          <path
            d="M 15 125 C 45 110, 75 80, 105 75 C 135 70, 140 35, 165 25"
            fill="none"
            stroke="url(#trackGrad)"
            strokeWidth="11"
            strokeLinecap="round"
          />
          {/* White inner highlight path line */}
          <path
            d="M 15 125 C 45 110, 75 80, 105 75 C 135 70, 140 35, 165 25"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.4"
          />

          {/* Destination Pin Circle & Marker (Orange) */}
          <circle cx="165" cy="25" r="3" fill="#FF5500" />
          <g transform="translate(165, 5)">
            <path
              d="M 0 0 C -6 0, -10 4, -10 10 C -10 16, 0 24, 0 24 C 0 24, 10 16, 10 10 C 10 4, 6 0, 0 0 Z"
              fill="#FF5500"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <circle cx="0" cy="9" r="3.5" fill="#ffffff" />
          </g>
        </svg>
      </div>

      {/* Brand Text TORE (Orange "TO", Lime Green "RE") */}
      {showText && !iconOnly && (
        <div className={`flex flex-col ${textClassName}`}>
          <span className="font-heading text-2xl font-black italic tracking-wide leading-none flex items-center">
            <span className="text-[#FF5500]">TO</span>
            <span className="text-[#84CC16]">RE</span>
          </span>
          <span className="text-[9px] font-extrabold text-slate-500 uppercase tracking-wider leading-none mt-0.5">
            Run & Conquer
          </span>
        </div>
      )}
    </div>
  );
}
