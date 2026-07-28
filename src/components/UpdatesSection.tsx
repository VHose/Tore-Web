"use client";

import { UPDATES_DATA } from "@/data/updatesData";
import { Flame, CheckCircle, Bug, Rocket, Calendar, ShieldCheck, Sparkles } from "lucide-react";

export default function UpdatesSection() {
  return (
    <section id="updates" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Catatan Rilis & <span className="text-emerald-600">Pembaruan Sistem</span>
          </h2>
          <p className="text-slate-600 text-base mt-2">
            Kami terus menyempurnakan aplikasi TORE secara berkala. Simak fitur baru, perbaikan bug, dan bocoran pengembangan terkini di bawah ini.
          </p>
        </div>

        {/* Timeline Updates */}
        <div className="space-y-8">
          {UPDATES_DATA.map((update, idx) => (
            <div
              key={update.version}
              className={`bg-white rounded-3xl p-6 sm:p-8 border ${
                update.isLatest
                  ? "border-orange-400 shadow-xl shadow-orange-500/5 ring-2 ring-orange-400/20"
                  : "border-slate-200/90 shadow-sm"
              }`}
            >
              {/* Header Info */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <span className="font-heading text-2xl sm:text-3xl font-black text-slate-900">
                    {update.version}
                  </span>
                  {update.isLatest && (
                    <span className="px-3 py-1 rounded-full bg-orange-500 text-white text-xs font-extrabold tracking-wide uppercase shadow-sm shadow-orange-500/30">
                      Versi Terbaru
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>{update.date}</span>
                </div>
              </div>

              {/* Title */}
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 mt-4 mb-6">
                {update.title}
              </h3>

              {/* Grid 3 Columns (Highlights, Bugs, Upcoming) */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Column 1: Feature Highlights */}
                <div className="bg-orange-50/60 p-5 rounded-2xl border border-orange-100">
                  <h4 className="font-heading text-base font-bold text-orange-900 mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-orange-600" />
                    Sorotan Fitur Baru
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    {update.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2: Bug Fixes */}
                <div className="bg-slate-100/70 p-5 rounded-2xl border border-slate-200">
                  <h4 className="font-heading text-base font-bold text-slate-800 mb-3 flex items-center gap-2">
                    <Bug className="w-4 h-4 text-slate-600" />
                    Perbaikan & Optimasi
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                    {update.bugFixes.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 3: Upcoming Features */}
                <div className="bg-emerald-50/60 p-5 rounded-2xl border border-emerald-100">
                  <h4 className="font-heading text-base font-bold text-emerald-900 mb-3 flex items-center gap-2">
                    <Rocket className="w-4 h-4 text-emerald-600" />
                    Sedang Dikembangkan
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    {update.upcomingFeatures.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
