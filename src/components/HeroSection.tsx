"use client";

import TerritoryMapMock from "./TerritoryMapMock";
import { Download, ShieldCheck, Flame, MapPin, Trophy, Navigation, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="hero" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-white">
      {/* Decorative Background Blur */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-orange-100/50 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            {/* Main Title */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Hanya Dengan Lari, Kamu Bisa Punya <span className="text-orange-500">Wilayah Sendiri.</span>
            </h1>

            {/* Slogan & Value Proposition */}
            <p className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed">
              <strong className="text-slate-800 font-semibold">TORE (Territory Ownership & running Experience)</strong> mengubah setiap kilometer larimu menjadi ajang perebutan wilayah yang seru. Jangan biarkan rute lari favoritmu dikuasai pelari lain!
            </p>

            {/* Download App CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#strong-cta"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl bg-orange-500 text-white font-bold text-base shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition-all transform active:scale-95"
              >
                <Download className="w-5 h-5" />
                <span>Rebut Wilayahmu Sekarang</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>

              <a
                href="#stories"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white border border-slate-200 text-slate-700 font-semibold text-base shadow-sm hover:bg-slate-50 hover:border-slate-300 transition-all"
              >
                <span>Baca Cerita Pelari</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-6 text-xs sm:text-sm text-slate-500 font-medium border-t border-slate-200/60">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Gratis 100%</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Sync Strava & Garmin</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>50,000+ Pelari Aktif</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Territory Map Simulator */}
          <div className="lg:col-span-6">
            <TerritoryMapMock />
          </div>
        </div>

        {/* 3-Step How TORE Works Section */}
        <div className="mt-20 pt-12 border-t border-slate-200/80">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
              Bagaimana TORE Mengubah Cara Larimu?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Dalam 3 langkah sederhana, ubah setiap tetes keringatmu menjadi jejak kekuasaan visual di peta real-time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Step 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative group">
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 font-heading font-bold text-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                01
              </div>
              <h3 className="font-heading text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <Navigation className="w-5 h-5 text-orange-500" />
                Lari & Pelacakan GPS
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Buka aplikasi TORE, aktifkan GPS, dan mulailah berlari di sekitar perumahan, jalan raya, atau taman favoritmu.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative group">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 font-heading font-bold text-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                02
              </div>
              <h3 className="font-heading text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-emerald-500" />
                Klaim & Warnai Peta
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Jalur lari yang kamu lewati otomatis membentuk poligon wilayah. Peta akan berubah menjadi warna khas faksi pilihanmu!
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative group">
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 font-heading font-bold text-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                03
              </div>
              <h3 className="font-heading text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-orange-500" />
                Pertahankan & Dominasi
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Jaga wilayahmu dari serbuan pesaing. Pertahankan luasan terluas untuk naik ke posisi puncak Leaderboard Season 4!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
