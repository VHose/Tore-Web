"use client";

import { useState } from "react";
import { MEMBERSHIP_FEATURES, PRICING_PLANS } from "@/data/membershipData";
import { Check, X, Shield, Sparkles, HelpCircle, ArrowRight, Zap, Crown } from "lucide-react";

export default function MembershipSection() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="membership" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Pilih Kebebasan atau <span className="text-orange-500">Dominasi Penuh</span>
          </h2>
          <p className="text-slate-600 text-base mt-2">
            Nikmati TORE 100% gratis selamanya atau tingkatkan akunmu ke Pro Member untuk membuka kustomisasi warna khusus, analitik tanpa batas, dan perlindungan wilayah.
          </p>

          {/* Monthly / Annual Billing Toggle */}
          <div className="inline-flex items-center gap-3 bg-slate-100 p-1.5 rounded-full border border-slate-200 mt-8">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                !isAnnual
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Tagihan Bulanan
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                isAnnual
                  ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <span>Tagihan Tahunan</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-400 text-slate-950 font-black text-[10px]">
                HEMAT 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          
          {/* Free Plan */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-colors">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
                  {PRICING_PLANS.free.badge}
                </span>
              </div>
              <h3 className="font-heading text-2xl font-bold text-slate-900">
                {PRICING_PLANS.free.name}
              </h3>
              <p className="text-slate-500 text-xs mt-1 mb-6">
                {PRICING_PLANS.free.description}
              </p>

              <div className="mb-6">
                <span className="font-heading text-4xl font-black text-slate-900">
                  Rp 0
                </span>
                <span className="text-xs text-slate-400 font-medium ml-1">/ selamanya</span>
              </div>
            </div>

            <a
              href="#strong-cta"
              className="w-full text-center py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-sm transition-all"
            >
              {PRICING_PLANS.free.buttonText}
            </a>
          </div>

          {/* Premium Plan */}
          <div className="bg-slate-900 text-white rounded-3xl p-8 border-2 border-orange-500 shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-orange-500 text-white px-4 py-1 rounded-bl-xl text-xs font-black uppercase tracking-wider">
              {PRICING_PLANS.premium.badge}
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <Crown className="w-5 h-5 text-amber-400" />
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                  PRO MEMBER
                </span>
              </div>
              <h3 className="font-heading text-2xl font-bold text-white">
                {PRICING_PLANS.premium.name}
              </h3>
              <p className="text-slate-300 text-xs mt-1 mb-6">
                {PRICING_PLANS.premium.description}
              </p>

              <div className="mb-2">
                <span className="font-heading text-4xl font-black text-orange-400">
                  {isAnnual ? PRICING_PLANS.premium.priceAnnual : PRICING_PLANS.premium.priceMonthly}
                </span>
                <span className="text-xs text-slate-400 font-medium ml-1">
                  {PRICING_PLANS.premium.period}
                </span>
              </div>
              {isAnnual && (
                <p className="text-[11px] font-semibold text-emerald-400 mb-6">
                  {PRICING_PLANS.premium.annualSavings}
                </p>
              )}
            </div>

            <a
              href="#strong-cta"
              className="w-full text-center py-3.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-sm transition-all shadow-md shadow-orange-500/20"
            >
              {PRICING_PLANS.premium.buttonText}
            </a>
          </div>

        </div>

        {/* Detailed Feature Comparison Table */}
        <div className="max-w-5xl mx-auto bg-slate-50 border border-slate-200/90 rounded-3xl overflow-hidden shadow-sm">
          <div className="p-6 bg-slate-100 border-b border-slate-200">
            <h3 className="font-heading text-xl font-bold text-slate-900">
              Tabel Perbandingan Fitur Detail
            </h3>
            <p className="text-slate-600 text-xs mt-0.5">
              Transparansi penuh tanpa biaya tersembunyi.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
                  <th className="py-4 px-6">Fitur Layanan</th>
                  <th className="py-4 px-6">Akun Gratis</th>
                  <th className="py-4 px-6 text-orange-600 font-extrabold">Pro Member</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 text-sm">
                {MEMBERSHIP_FEATURES.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-100/50 transition-colors">
                    <td className="py-4 px-6 font-semibold text-slate-800">
                      <div className="flex items-center gap-1.5">
                        <span>{row.feature}</span>
                        {row.tooltip && (
                          <span title={row.tooltip} className="cursor-help text-slate-400 hover:text-slate-600">
                            <HelpCircle className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-600 text-xs sm:text-sm font-medium">
                      {typeof row.free === "boolean" ? (
                        row.free ? <Check className="w-5 h-5 text-emerald-600" /> : <X className="w-5 h-5 text-slate-300" />
                      ) : (
                        row.free
                      )}
                    </td>
                    <td className="py-4 px-6 font-bold text-slate-900 text-xs sm:text-sm">
                      {typeof row.premium === "boolean" ? (
                        row.premium ? <Check className="w-5 h-5 text-orange-500 stroke-[3]" /> : <X className="w-5 h-5 text-slate-300" />
                      ) : (
                        <span className="text-orange-600">{row.premium}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
