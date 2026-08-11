"use client";

import ToreLogo from "./ToreLogo";
import { MapPin, Globe, Share2, MessageCircle, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-900">
          
          {/* Col 1 & 2: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#hero" className="inline-block">
              <ToreLogo variant="dark" />
            </a>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              <strong>TORE (Territory Ownership & running Experience)</strong> — Platform gamifikasi olahraga lari pertama di mana setiap langkah kaki mengklaim dan mewarnai peta wilayah kekuasaanmu.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-900 hover:bg-orange-500 hover:text-white flex items-center justify-center transition-colors" title="Instagram">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-900 hover:bg-orange-500 hover:text-white flex items-center justify-center transition-colors" title="Twitter / X">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-900 hover:bg-orange-500 hover:text-white flex items-center justify-center transition-colors" title="Community">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>


          {/* Col 3: Navigasi */}
          <div>
            <h4 className="font-heading text-base font-bold text-white uppercase tracking-wider mb-4">
              Navigasi Halaman
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="/" className="hover:text-orange-400 transition-colors">Dashboard Utama</a></li>
              <li><a href="/pre-register" className="text-orange-400 font-semibold hover:underline transition-colors">Pre-Register Season 5 (TOFU)</a></li>
              <li><a href="/komunitas" className="text-emerald-400 font-semibold hover:underline transition-colors">Komunitas & Group WA (MOFU)</a></li>
              <li><a href="/#leaderboard" className="hover:text-orange-400 transition-colors">Papan Peringkat (Season 4)</a></li>
              <li><a href="/#updates" className="hover:text-orange-400 transition-colors">Catatan Rilis (Updates)</a></li>
              <li><a href="/#membership" className="hover:text-orange-400 transition-colors">Sistem Membership</a></li>
              <li><a href="/#stories" className="hover:text-orange-400 transition-colors">Stories & Artikel</a></li>
              <li><a href="/#faq" className="hover:text-orange-400 transition-colors">Pertanyaan Umum (FAQ)</a></li>
            </ul>
          </div>

          {/* Col 4: Keamanan & Privasi */}
          <div>
            <h4 className="font-heading text-base font-bold text-white uppercase tracking-wider mb-4">
              Legal & Privasi
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#" className="hover:text-orange-400 transition-colors">Kebijakan Privasi GPS</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Syarat & Ketentuan Layanan</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Fair Play & Anti-Spoofing</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Pedoman Komunitas</a></li>
            </ul>
          </div>

          {/* Col 5: Kontak Bisnis */}
          <div>
            <h4 className="font-heading text-base font-bold text-white uppercase tracking-wider mb-4">
              Kontak Bisnis
            </h4>
            <p className="text-xs text-slate-400 mb-2">Punya ide kolaborasi atau event?</p>
            <a href="mailto:business@tore.app" className="text-sm font-bold text-orange-400 hover:underline block mb-4">
              business@tore.app
            </a>
            <a href="#contact" className="inline-block px-4 py-2 rounded-xl bg-slate-900 text-xs font-bold text-white border border-slate-800 hover:border-slate-700">
              Kirim Proposal
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 TORE (Territory Ownership & running Experience). Hak Cipta Dilindungi Undang-Undang.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-orange-400 font-semibold transition-colors"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
