"use client";

import { useState } from "react";
import {
  Sparkles,
  Ticket,
  Users,
  MapPin,
  Flame,
  ArrowRight,
  Gift,
  CheckCircle2,
  Share2,
  Copy,
  Check,
  ShieldCheck,
  Zap,
} from "lucide-react";

export default function PreRegisterSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    whatsapp: "",
    email: "",
    city: "Jakarta",
    faction: "orange", // 'orange' (Striker) or 'emerald' (Guardian)
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedTicket, setCopiedTicket] = useState(false);
  const [ticketId, setTicketId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.whatsapp || !formData.email) return;

    // Generate random ticket ID
    const randomId = "TORE-S5-" + Math.floor(100000 + Math.random() * 900000);
    setTicketId(randomId);
    setIsSubmitted(true);
  };

  const handleCopyTicket = () => {
    navigator.clipboard.writeText(
      `Saya sudah pre-register TORE Season 5! ID Tiket Pioneer saya: ${ticketId}. Yuk gabung dan rebut wilayahmu!`
    );
    setCopiedTicket(true);
    setTimeout(() => setCopiedTicket(false), 3000);
  };

  return (
    <section id="pre-register" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Decorative Blur */}
      <div className="absolute top-1/4 left-0 -ml-20 w-80 h-80 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 -mr-20 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Pre-Registration Season 5 VIP Access</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Amankan Slot <span className="text-orange-500">Pioneer Season 5</span> & Dapatkan Exclusive Perks!
          </h2>

          <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
            Daftar lebih awal sebelum Season 5 resmi dibuka. Jadilah yang pertama menguasai rute favoritmu di kota dengan <strong className="text-white">500 Bonus Territorial Power</strong> dan badge eksklusif!
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 shadow-lg flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/40 text-orange-400 flex items-center justify-center shrink-0">
              <Ticket className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-white mb-1">VIP Pioneer Badge</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Lencana eksklusif di profil aplikasi yang menandakan kamu adalah pelari perintis generasi awal TORE.
              </p>
            </div>
          </div>

          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 shadow-lg flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-white mb-1">+500 Power Bonus</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Langsung mendapatkan poin klaim wilayah awal begitu Season 5 dimulai untuk langsung mendominasi peta.
              </p>
            </div>
          </div>

          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 shadow-lg flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center shrink-0">
              <Gift className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-white mb-1">TORE Jersey Giveaway</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Undian 100 TORE Official Running Jersey khusus untuk pendaftar awal yang menyelesaikan pre-registrasi.
              </p>
            </div>
          </div>
        </div>

        {/* Main Pre-Registration Card / Form or Success Ticket */}
        <div className="bg-slate-800/90 border border-slate-700 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl max-w-4xl mx-auto">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-b border-slate-700 pb-6 mb-6">
                <h3 className="font-heading text-2xl font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-orange-500" />
                  Formulir VIP Early Access
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Isi data diri di bawah ini secara lengkap. Informasi pendaftaran akan dikirimkan ke WhatsApp & Email kamu.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Nama Lengkap <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Raditya Pratama"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                  />
                </div>

                {/* WhatsApp */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Nomor WhatsApp <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Contoh: 081234567890"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Alamat Email <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Contoh: raditya@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                  />
                </div>

                {/* City */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Kota / Wilayah Utama Lari
                  </label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all cursor-pointer"
                  >
                    <option value="Jakarta">Jakarta</option>
                    <option value="Bandung">Bandung</option>
                    <option value="Surabaya">Surabaya</option>
                    <option value="Yogyakarta">Yogyakarta</option>
                    <option value="Semarang">Semarang</option>
                    <option value="Medan">Medan</option>
                    <option value="Bali">Bali</option>
                    <option value="Kota Lain">Kota Lainnya</option>
                  </select>
                </div>
              </div>

              {/* Faction Choice */}
              <div className="space-y-3 pt-2">
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Pilih Faksi Awalmu
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Faksi Oren */}
                  <div
                    onClick={() => setFormData({ ...formData, faction: "orange" })}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      formData.faction === "orange"
                        ? "bg-orange-500/10 border-orange-500 text-white shadow-md shadow-orange-500/10"
                        : "bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-600"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-heading font-bold text-base text-orange-400">
                        Faksi Oren (Striker)
                      </span>
                      {formData.faction === "orange" && (
                        <CheckCircle2 className="w-5 h-5 text-orange-500" />
                      )}
                    </div>
                    <p className="text-xs text-slate-400">
                      Gaya lari ekspansif, fokus pada perluasan dan penguasaan wilayah rute baru yang agresif.
                    </p>
                  </div>

                  {/* Faksi Hijau */}
                  <div
                    onClick={() => setFormData({ ...formData, faction: "emerald" })}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      formData.faction === "emerald"
                        ? "bg-emerald-500/10 border-emerald-500 text-white shadow-md shadow-emerald-500/10"
                        : "bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-600"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-heading font-bold text-base text-emerald-400">
                        Faksi Hijau (Guardian)
                      </span>
                      {formData.faction === "emerald" && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      )}
                    </div>
                    <p className="text-xs text-slate-400">
                      Gaya lari bertahan & konsisten, fokus mempertahankan teritori favorit dengan streak harian.
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-orange-500 text-white font-heading font-extrabold text-base shadow-xl shadow-orange-500/20 hover:bg-orange-600 transition-all flex items-center justify-center gap-2 transform active:scale-98 cursor-pointer"
                >
                  <span>Klaim VIP Early Access Season 5</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <p className="text-[11px] text-center text-slate-500 mt-3">
                  Data kamu 100% aman dan hanya digunakan untuk pengiriman tiket VIP TORE Season 5.
                </p>
              </div>
            </form>
          ) : (
            /* Digital Ticket Success State */
            <div className="text-center space-y-6 animate-in fade-in zoom-in duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 text-emerald-400 mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h3 className="font-heading text-3xl font-black text-white mb-2">
                  Selamat, Pre-Registrasi Berhasil!
                </h3>
                <p className="text-slate-300 text-sm max-w-lg mx-auto">
                  Kamu resmi terdaftar sebagai <strong className="text-orange-400">Pioneer Season 5</strong>. Tiket digital & bonus 500 Territorial Power telah diamankan untuk akunmu.
                </p>
              </div>

              {/* Digital Pioneer Ticket Card */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-950 border-2 border-orange-500/50 rounded-2xl p-6 shadow-2xl relative overflow-hidden max-w-md mx-auto text-left">
                <div className="absolute top-0 right-0 px-3 py-1 bg-orange-500 text-white text-[10px] font-black uppercase rounded-bl-xl tracking-wider">
                  SEASON 5 PIONEER
                </div>

                <div className="flex items-center gap-3 border-b border-slate-800 pb-4 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-orange-500 flex items-center justify-center font-black font-heading text-lg">
                    T5
                  </div>
                  <div>
                    <h4 className="font-heading font-extrabold text-white text-base leading-tight">
                      {formData.fullName}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {formData.city} • Faksi {formData.faction === "orange" ? "Oren (Striker)" : "Hijau (Guardian)"}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>STATUS TIKET:</span>
                    <span className="text-emerald-400 font-bold">VERIFIED PIONEER</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>ID TIKET:</span>
                    <span className="font-mono text-white font-bold tracking-wider">{ticketId}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>BONUS KLAIM:</span>
                    <span className="text-amber-300 font-bold">+500 Power & Badge VIP</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-dashed border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
                  <span>Official Ticket TORE Season 5</span>
                  <span>tore.app</span>
                </div>
              </div>

              {/* Share & Copy Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleCopyTicket}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-semibold text-sm transition-all cursor-pointer"
                >
                  {copiedTicket ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>Tersalin ke Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Salin ID Tiket</span>
                    </>
                  )}
                </button>

                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `Saya baru saja pre-register TORE Season 5! Dapatkan tiket Pioneer kamu di https://tore.app (ID Tiket saya: ${ticketId})`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Bagikan ke WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
