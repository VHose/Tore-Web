"use client";

import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, ShieldAlert, Sparkles, Navigation, Layers, Zap } from "lucide-react";

export default function TerritoryMapMock() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(65);
  const [activeFaction, setActiveFaction] = useState<"orange" | "green">("orange");
  const [claimedArea, setClaimedArea] = useState(12.4);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            return 10;
          }
          return prev + 1;
        });
        setClaimedArea((prev) => +(12.4 + (progress / 100) * 8.2).toFixed(1));
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, progress]);

  return (
    <div className="relative rounded-3xl overflow-hidden bg-slate-900 border-4 border-white shadow-2xl shadow-slate-950/20 group">
      {/* Map Header Overlay */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700/80 px-3.5 py-1.5 rounded-full flex items-center gap-2 pointer-events-auto">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-semibold text-white tracking-wide">
            LIVE GPS SESSIONS • JAKARTA SELATAN
          </span>
        </div>

        {/* Faction Selector */}
        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700/80 p-1 rounded-full flex items-center gap-1 pointer-events-auto shadow-lg">
          <button
            onClick={() => setActiveFaction("orange")}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
              activeFaction === "orange"
                ? "bg-orange-500 text-white shadow-md shadow-orange-500/50"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Faksi Oren
          </button>
          <button
            onClick={() => setActiveFaction("green")}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
              activeFaction === "green"
                ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/50"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Faksi Hijau
          </button>
        </div>
      </div>

      {/* Simulated Map Visualizer */}
      <div className="relative h-[380px] sm:h-[460px] w-full bg-[#141b2d] overflow-hidden select-none">
        {/* Grid Map Pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-25" width="100%" height="100%">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#475569" strokeWidth="1" />
            </pattern>
            <radialGradient id="claimGlowOrange" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.05" />
            </radialGradient>
            <radialGradient id="claimGlowGreen" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.05" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Simulated Road Networks */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 450">
          {/* Main roads */}
          <path d="M 50 220 Q 200 180, 350 260 T 550 200" fill="none" stroke="#334155" strokeWidth="12" strokeLinecap="round" />
          <path d="M 120 50 Q 250 200, 220 400" fill="none" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
          <path d="M 420 50 Q 300 250, 480 400" fill="none" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
          <path d="M 50 100 C 180 120, 220 300, 550 350" fill="none" stroke="#1e293b" strokeWidth="6" />

          {/* Neutral Territory Zones */}
          <polygon points="80,120 180,100 220,180 120,220" fill="#334155" fillOpacity="0.3" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 4" />
          <polygon points="350,80 460,110 420,220 300,190" fill="#334155" fillOpacity="0.2" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 4" />

          {/* Rival Territory Zone (Opposing Faction) */}
          <polygon
            points="380,240 520,220 540,340 410,380"
            fill={activeFaction === "orange" ? "#10B981" : "#FF6B00"}
            fillOpacity="0.35"
            stroke={activeFaction === "orange" ? "#10B981" : "#FF6B00"}
            strokeWidth="2.5"
          />
          <text x="430" y="300" fill="#ffffff" fontSize="12" fontWeight="bold" opacity="0.8">
            {activeFaction === "orange" ? "Wilayah Faksi Hijau" : "Wilayah Faksi Oren"}
          </text>

          {/* Active Claimed Territory Zone (Player's Faction) */}
          <polygon
            points="140,160 280,140 320,300 180,340"
            fill={activeFaction === "orange" ? "url(#claimGlowOrange)" : "url(#claimGlowGreen)"}
            fillOpacity={progress / 100}
            stroke={activeFaction === "orange" ? "#FF6B00" : "#10B981"}
            strokeWidth="3.5"
            className="transition-all duration-300"
          />

          {/* Live Dynamic Running Track */}
          <path
            d="M 140 160 L 280 140 L 320 300 L 180 340 Z"
            fill="none"
            stroke={activeFaction === "orange" ? "#FF5500" : "#22C55E"}
            strokeWidth="4"
            strokeDasharray="600"
            strokeDashoffset={600 - (progress / 100) * 600}
            strokeLinecap="round"
          />

          {/* Runner Avatar Marker */}
          {(() => {
            // Calculate approximate runner coordinates based on progress percentage
            let rx = 140, ry = 160;
            if (progress < 25) {
              const t = progress / 25;
              rx = 140 + t * (280 - 140);
              ry = 160 + t * (140 - 160);
            } else if (progress < 50) {
              const t = (progress - 25) / 25;
              rx = 280 + t * (320 - 280);
              ry = 140 + t * (300 - 140);
            } else if (progress < 75) {
              const t = (progress - 50) / 25;
              rx = 320 + t * (180 - 320);
              ry = 300 + t * (340 - 300);
            } else {
              const t = (progress - 75) / 25;
              rx = 180 + t * (140 - 180);
              ry = 340 + t * (160 - 340);
            }
            return (
              <g transform={`translate(${rx}, ${ry})`}>
                <circle r="16" fill={activeFaction === "orange" ? "#FF6B00" : "#10B981"} opacity="0.3" className="animate-ping" />
                <circle r="10" fill={activeFaction === "orange" ? "#FF6B00" : "#10B981"} stroke="#ffffff" strokeWidth="2.5" />
                <circle r="4" fill="#ffffff" />
              </g>
            );
          })()}
        </svg>

        {/* Claiming Banner Status */}
        <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 p-3.5 rounded-2xl">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white shadow-lg ${
                activeFaction === "orange" ? "bg-orange-500 shadow-orange-500/30" : "bg-emerald-500 shadow-emerald-500/30"
              }`}
            >
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Status Penguasaan
                </span>
                <span className="px-2 py-0.5 text-[10px] font-extrabold rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  REBUT KEMBALI
                </span>
              </div>
              <p className="text-sm font-bold text-white font-heading tracking-wide">
                Luas Diklaim: <span className={activeFaction === "orange" ? "text-orange-400" : "text-emerald-400"}>{claimedArea} km²</span> (Pace: 5&apos;12&quot;/km)
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors border border-slate-700"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? "Jeda Simulation" : "Putar Map"}</span>
            </button>
            <button
              onClick={() => setProgress(10)}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors border border-slate-700"
              title="Reset Rute"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
