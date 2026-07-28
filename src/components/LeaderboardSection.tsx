"use client";

import { useState } from "react";
import { LEADERBOARD_DATA, REGIONS_LIST } from "@/data/leaderboardData";
import { Trophy, Medal, MapPin, Flame, Filter, Sparkles, ChevronRight, Crown } from "lucide-react";

export default function LeaderboardSection() {
  const [selectedRegion, setSelectedRegion] = useState("Semua Wilayah");

  const filteredRunners = selectedRegion === "Semua Wilayah"
    ? LEADERBOARD_DATA
    : LEADERBOARD_DATA.filter((r) => r.region === selectedRegion);

  return (
    <section id="leaderboard" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              Papan Peringkat <span className="text-orange-500">Penguasa Wilayah</span>
            </h2>
            <p className="text-slate-600 text-base max-w-2xl mt-2">
              Siapa yang memegang kendali atas jalan-jalan di kotamu saat ini? Lihat daftar pelari paling aktif dan pertahankan posisi punjakmu!
            </p>
          </div>

          {/* Region Filter Dropdown */}
          <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
            <Filter className="w-4 h-4 text-slate-500 ml-2" />
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="bg-transparent text-sm font-semibold text-slate-700 outline-none pr-4 cursor-pointer"
            >
              {REGIONS_LIST.map((reg) => (
                <option key={reg} value={reg}>
                  {reg}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Top 3 Winner Podium Visual */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {LEADERBOARD_DATA.slice(0, 3).map((runner) => {
            const isFirst = runner.rank === 1;
            const isSecond = runner.rank === 2;
            const isThird = runner.rank === 3;

            return (
              <div
                key={runner.rank}
                className={`relative rounded-3xl p-6 transition-all duration-300 ${
                  isFirst
                    ? "bg-amber-50 border-2 border-amber-400 shadow-xl shadow-amber-500/10 md:-translate-y-3"
                    : isSecond
                    ? "bg-slate-50 border border-slate-300 shadow-md"
                    : "bg-slate-50 border border-slate-300 shadow-md"
                }`}
              >
                {/* Crown / Rank Icon */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black uppercase ${
                      isFirst
                        ? "bg-amber-400 text-slate-900"
                        : isSecond
                        ? "bg-slate-300 text-slate-800"
                        : "bg-amber-700/20 text-amber-800"
                    }`}
                  >
                    {isFirst && <Crown className="w-3.5 h-3.5 fill-slate-900" />}
                    Rank #{runner.rank}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded text-[11px] font-extrabold uppercase ${
                      runner.faction === "orange"
                        ? "bg-orange-100 text-orange-600 border border-orange-200"
                        : "bg-emerald-100 text-emerald-600 border border-emerald-200"
                    }`}
                  >
                    Faksi {runner.faction === "orange" ? "Oren" : "Hijau"}
                  </span>
                </div>

                {/* Avatar & Runner Info */}
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={runner.avatarUrl}
                    alt={runner.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow"
                  />
                  <div>
                    <h3 className="font-heading text-lg font-bold text-slate-900 leading-tight">
                      {runner.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">{runner.username}</p>
                    <div className="flex items-center gap-1 text-xs text-slate-600 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-orange-500" />
                      <span>{runner.region}</span>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      LUAS WILAYAH
                    </span>
                    <span className="font-heading text-xl font-black text-slate-900">
                      {runner.areaKm2} <span className="text-xs font-normal text-slate-500">km²</span>
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      STREAK HARI
                    </span>
                    <span className="font-heading text-base font-bold text-emerald-600 flex items-center gap-1 justify-end">
                      <Flame className="w-4 h-4 fill-emerald-500 text-emerald-500" />
                      {runner.streakDays} Hari
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Full Ranking Table */}
        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-4 px-6">Peringkat</th>
                  <th className="py-4 px-6">Pelari</th>
                  <th className="py-4 px-6">Wilayah Utama</th>
                  <th className="py-4 px-6">Total Luas Diklaim</th>
                  <th className="py-4 px-6">Faksi</th>
                  <th className="py-4 px-6 text-right">Lencana</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredRunners.map((runner) => (
                  <tr key={runner.rank} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6 font-heading font-black text-base text-slate-900">
                      #{runner.rank}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={runner.avatarUrl}
                          alt={runner.name}
                          className="w-10 h-10 rounded-full object-cover border border-slate-200"
                        />
                        <div>
                          <p className="font-bold text-slate-900 leading-tight">{runner.name}</p>
                          <p className="text-xs text-slate-400">{runner.username}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-medium text-slate-600">
                      {runner.region}
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-heading font-extrabold text-base text-slate-900">
                        {runner.areaKm2} km²
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${
                          runner.faction === "orange"
                            ? "bg-orange-100 text-orange-700"
                            : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {runner.faction === "orange" ? "Oren" : "Hijau"}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        {runner.badgeTitle}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Leaderboard Callout Footer */}
          <div className="bg-orange-500 p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-heading text-xl font-bold">Ingin Namamu Masuk Dalam Daftar Penguasa?</h4>
              <p className="text-slate-100 text-sm">Unduh aplikasi TORE dan mulai lari untuk merebut wilayah pertamamu hari ini!</p>
            </div>
            <a
              href="#strong-cta"
              className="px-6 py-3 rounded-xl bg-white text-slate-900 font-extrabold text-sm hover:bg-slate-100 transition-all shadow-md shrink-0"
            >
              Unduh Aplikasi TORE
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
