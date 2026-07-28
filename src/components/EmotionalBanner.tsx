"use client";

import { Flame, ShieldAlert, Award, HeartHandshake, ArrowRight, Compass, Zap } from "lucide-react";

export default function EmotionalBanner() {
  return (
    <section className="py-16 sm:py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-slate-800 border border-slate-700/80 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Bayangkan Bangun Pagi dan Melihat <span className="text-orange-400">Rute Favoritmu</span> Sudah Direbut Orang Lain!
              </h2>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                Rasa malas sering kali menang saat lari terasa hanya sebagai angka statistik biasa. Tapi saat jalan di depan rumahmu menjadi medan perang persahabatan, setiap tetes keringat punya makna kepemilikan yang nyata.
              </p>

              {/* Emotional Comparison Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-700/60">
                  <div className="flex items-center gap-2 text-rose-400 font-bold text-sm mb-1">
                    <ShieldAlert className="w-4 h-4" />
                    <span>Lari Biasa (Tanpa TORE)</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Fokus pada angka km yang membosankan, mudah menyerah di kilometer awal, rute terasa monoton.
                  </p>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-orange-500/40">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm mb-1">
                    <Zap className="w-4 h-4 text-emerald-400" />
                    <span>Pengalaman Penguasaan TORE</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Semangat kompetisi membara, terpacu merebut jalan favorit, peta berubah menjadi warna khasmu!
                  </p>
                </div>
              </div>

              {/* Callout Quote */}
              <div className="p-4 rounded-xl bg-orange-500/10 border-l-4 border-orange-500 text-orange-200 text-sm font-medium italic">
                &ldquo;Pengen punya wilayah sendiri dari kerja keras kita? Mari lari dengan TORE dan rebut kembali wilayah kamu.&rdquo;
              </div>
            </div>

            {/* Right Visual Image Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=800&q=80"
                  alt="Runner in Action - TORE Experience"
                  className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent flex flex-col justify-end p-6">
                  <div className="bg-slate-900/90 backdrop-blur-md p-3.5 rounded-xl border border-slate-700">
                    <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-0.5">
                      PENCAPAIAN VISUAL REAL-TIME
                    </p>
                    <p className="text-sm font-semibold text-white">
                      &ldquo;Setiap langkah kaki adalah pernyataan bahwa jalan ini milikmu.&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
