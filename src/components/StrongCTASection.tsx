"use client";

import { Download, QrCode, Sparkles, MapPin, Trophy, ShieldCheck, Flame, ArrowRight, Smartphone, Play } from "lucide-react";

export default function StrongCTASection() {
  return (
    <section id="strong-cta" className="py-20 bg-orange-500 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main CTA Card Container */}
        <div className="bg-slate-900 border border-white/10 rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column: Headlines & Buttons */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
                Siap Rebut <span className="text-amber-300">Wilayah Pertama</span> Kamu Sekarang?
              </h2>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
                Setiap detik yang kamu lewatkan adalah kesempatan bagi runner lain untuk menguasai jalan favoritmu. Unduh TORE 100% Gratis dan buktikan hasil kerja kerasmu di peta!
              </p>

              {/* Download Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                {/* App Store Button */}
                <a
                  href="#download-ios"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl bg-white text-slate-950 font-bold text-sm hover:bg-slate-100 transition-all shadow-xl hover:scale-105 active:scale-95"
                >
                  <Smartphone className="w-6 h-6 text-slate-950" />
                  <div className="text-left">
                    <span className="text-[10px] font-semibold text-slate-500 uppercase block -mb-0.5">Download di</span>
                    <span className="text-base font-extrabold font-heading">App Store</span>
                  </div>
                </a>


                {/* Google Play Button */}
                <a
                  href="#download-android"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl bg-slate-800 text-white font-bold text-sm hover:bg-slate-700 transition-all border border-slate-700 shadow-xl hover:scale-105 active:scale-95"
                >
                  <Play className="w-5 h-5 fill-emerald-400 text-emerald-400" />
                  <div className="text-left">
                    <span className="text-[10px] font-semibold text-slate-400 uppercase block -mb-0.5">GET IT ON</span>
                    <span className="text-base font-extrabold font-heading">Google Play</span>
                  </div>
                </a>
              </div>

              {/* Live Counters */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800 text-slate-300 text-xs sm:text-sm font-medium">
                <div>
                  <span className="font-heading text-2xl sm:text-3xl font-black text-orange-400 block">50,000+</span>
                  <span>Pelari Aktif</span>
                </div>
                <div>
                  <span className="font-heading text-2xl sm:text-3xl font-black text-emerald-400 block">1.2M+ km²</span>
                  <span>Wilayah Diklaim</span>
                </div>
                <div>
                  <span className="font-heading text-2xl sm:text-3xl font-black text-amber-300 block">Season 4</span>
                  <span>Live Ranking</span>
                </div>
              </div>

            </div>

            {/* Right Column: QR Code Box */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="bg-white p-6 sm:p-8 rounded-3xl text-slate-900 shadow-2xl text-center border-4 border-orange-400 max-w-sm w-full">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 mb-4">
                  <QrCode className="w-6 h-6" />
                </div>

                <h3 className="font-heading text-2xl font-bold text-slate-900 mb-1">
                  Scan QR Code
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  Arahkan kamera HP kamu untuk mengunduh aplikasi TORE secara instan.
                </p>

                {/* Simulated QR Code Graphic */}
                <div className="bg-slate-900 p-4 rounded-2xl inline-block mx-auto mb-4 border border-slate-200">
                  <div className="w-44 h-44 bg-white p-2 rounded-xl flex flex-col items-center justify-center relative overflow-hidden">
                    <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
                      <rect width="100" height="100" fill="white" />
                      {/* Top Left Marker */}
                      <rect x="5" y="5" width="30" height="30" fill="#0f172a" />
                      <rect x="10" y="10" width="20" height="20" fill="white" />
                      <rect x="15" y="15" width="10" height="10" fill="#FF6B00" />
                      {/* Top Right Marker */}
                      <rect x="65" y="5" width="30" height="30" fill="#0f172a" />
                      <rect x="70" y="10" width="20" height="20" fill="white" />
                      <rect x="75" y="15" width="10" height="10" fill="#10B981" />
                      {/* Bottom Left Marker */}
                      <rect x="5" y="65" width="30" height="30" fill="#0f172a" />
                      <rect x="10" y="70" width="20" height="20" fill="white" />
                      <rect x="15" y="75" width="10" height="10" fill="#FF6B00" />
                      {/* Random QR Pattern Dots */}
                      <rect x="42" y="10" width="10" height="10" fill="#0f172a" />
                      <rect x="42" y="25" width="10" height="10" fill="#0f172a" />
                      <rect x="10" y="42" width="10" height="10" fill="#0f172a" />
                      <rect x="25" y="42" width="10" height="10" fill="#0f172a" />
                      <rect x="42" y="42" width="16" height="16" fill="#FF6B00" />
                      <rect x="65" y="42" width="10" height="10" fill="#0f172a" />
                      <rect x="80" y="42" width="10" height="10" fill="#0f172a" />
                      <rect x="42" y="65" width="10" height="10" fill="#0f172a" />
                      <rect x="65" y="65" width="10" height="10" fill="#10B981" />
                      <rect x="80" y="80" width="10" height="10" fill="#0f172a" />
                      <rect x="52" y="80" width="10" height="10" fill="#0f172a" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 text-white font-black font-heading flex items-center justify-center text-xs shadow">
                        <span className="text-[#FF5500]">TO</span><span className="text-[#84CC16]">RE</span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-[11px] font-semibold text-emerald-600 uppercase tracking-wider">
                  ✓ Kompatibel iOS 15+ & Android 9+
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
