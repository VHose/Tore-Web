"use client";

import { useState } from "react";
import {
  Users,
  MessageSquare,
  MapPin,
  Flame,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Search,
  ExternalLink,
  Award,
  Heart,
  Camera,
} from "lucide-react";

// Community Activity Photos Mock Data
const COMMUNITY_PHOTOS = [
  {
    id: 1,
    category: "Morning Run",
    title: "Morning Conquest Senayan & GBK",
    location: "Jakarta Pusat",
    date: "Minggu Lalu",
    members: "145 Pelari",
    faction: "Oren",
    imageUrl:
      "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=800&q=80",
    caption: "Faksi Oren berhasil merebut full keliling ring GBK dengan total 42 km²!",
  },
  {
    id: 2,
    category: "Faction Battle",
    title: "Derby Wilayah Dago vs Pasteur",
    location: "Bandung",
    date: "3 Hari Lalu",
    members: "98 Pelari",
    faction: "Hijau",
    imageUrl:
      "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?auto=format&fit=crop&w=800&q=80",
    caption: "Faksi Hijau bertahan sengit di kawasan Dago Atas dari gempuran pelari malam.",
  },
  {
    id: 3,
    category: "City Meetup",
    title: "Grand Gathering TORE Surabaya",
    location: "Surabaya",
    date: "1 Minggu Lalu",
    members: "210 Pelari",
    faction: "Semua",
    imageUrl:
      "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=800&q=80",
    caption: "Meetup gabungan antar faksi se-Jawa Timur dilanjutkan sesi lari klaim wilayah bersama.",
  },
  {
    id: 4,
    category: "Night Run",
    title: "Midnight Territory Patrol Sudirman",
    location: "Jakarta Selatan",
    date: "Kemarin Malam",
    members: "64 Pelari",
    faction: "Oren",
    imageUrl:
      "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=800&q=80",
    caption: "Lari malam hening tapi penuh strategi di rute bisnis Sudirman-Thamrin.",
  },
  {
    id: 5,
    category: "Morning Run",
    title: "Jogja Heritage Run & Claim",
    location: "Yogyakarta",
    date: "4 Hari Lalu",
    members: "112 Pelari",
    faction: "Hijau",
    imageUrl:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80",
    caption: "Mewarnai rute Malioboro hingga Tugu dengan bendera Faksi Hijau.",
  },
  {
    id: 6,
    category: "Faction Battle",
    title: "Bali Coastal Territory Clash",
    location: "Denpasar & Kuta",
    date: "2 Hari Lalu",
    members: "85 Pelari",
    faction: "Oren",
    imageUrl:
      "https://images.unsplash.com/photo-1486218119243-13883505764c?auto=format&fit=crop&w=800&q=80",
    caption: "Perebutan rute pesisir pantai Kuta Bali antara faksi lokal vs pelari turis.",
  },
];

// WhatsApp Regional Groups Data
const WA_GROUPS = [
  {
    id: "wa-jkt-orange",
    region: "Jakarta Pusat & Selatan",
    faction: "Oren (Striker)",
    members: "2,450+ Member",
    activity: "Sangat Aktif • Meetup Tiap Rabu & Minggu",
    whatsappLink: "https://wa.me/?text=Halo%20Captain%20TORE!%20Saya%20ingin%20gabung%20Grup%20WA%20Komunitas%20Jakarta%20Faksi%20Oren.",
    badgeColor: "bg-orange-100 text-orange-700 border-orange-200",
  },
  {
    id: "wa-jkt-green",
    region: "Jakarta Barat & Utara",
    faction: "Hijau (Guardian)",
    members: "1,980+ Member",
    activity: "Sangat Aktif • Patroli Rute Malam",
    whatsappLink: "https://wa.me/?text=Halo%20Captain%20TORE!%20Saya%20ingin%20gabung%20Grup%20WA%20Komunitas%20Jakarta%20Faksi%20Hijau.",
    badgeColor: "bg-emerald-100 text-emerald-700 border-emerald-200",
  },
  {
    id: "wa-bdg",
    region: "Bandung Raya (Dago & Cimahi)",
    faction: "Gabungan Faksi",
    members: "1,620+ Member",
    activity: "Aktif • Morning Run Minggu Pagi",
    whatsappLink: "https://wa.me/?text=Halo%20Captain%20TORE!%20Saya%20ingin%20gabung%20Grup%20WA%20Komunitas%20Bandung.",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
  },
  {
    id: "wa-sby",
    region: "Surabaya & Sidoarjo",
    faction: "Gabungan Faksi",
    members: "1,340+ Member",
    activity: "Aktif • City Territory Challenge",
    whatsappLink: "https://wa.me/?text=Halo%20Captain%20TORE!%20Saya%20ingin%20gabung%20Grup%20WA%20Komunitas%20Surabaya.",
    badgeColor: "bg-blue-100 text-blue-700 border-blue-200",
  },
  {
    id: "wa-jogja",
    region: "Yogyakarta & Solo",
    faction: "Gabungan Faksi",
    members: "1,150+ Member",
    activity: "Aktif • Sunday Morning Heritage Run",
    whatsappLink: "https://wa.me/?text=Halo%20Captain%20TORE!%20Saya%20ingin%20gabung%20Grup%20WA%20Komunitas%20Jogja.",
    badgeColor: "bg-purple-100 text-purple-700 border-purple-200",
  },
  {
    id: "wa-bali",
    region: "Bali (Denpasar, Badung, Gianyar)",
    faction: "Gabungan Faksi",
    members: "890+ Member",
    activity: "Aktif • Sunset Beach Run & Claim",
    whatsappLink: "https://wa.me/?text=Halo%20Captain%20TORE!%20Saya%20ingin%20gabung%20Grup%20WA%20Komunitas%20Bali.",
    badgeColor: "bg-teal-100 text-teal-700 border-teal-200",
  },
];

export default function CommunitySection() {
  const [activeTab, setActiveTab] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["Semua", "Morning Run", "Faction Battle", "City Meetup", "Night Run"];

  const filteredPhotos = activeTab === "Semua"
    ? COMMUNITY_PHOTOS
    : COMMUNITY_PHOTOS.filter((photo) => photo.category === activeTab);

  const filteredGroups = WA_GROUPS.filter(
    (g) =>
      g.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.faction.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="komunitas" className="py-20 bg-slate-50 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 border border-orange-200 text-orange-600 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4">
            <Users className="w-4 h-4" />
            <span>Komunitas Pelari & Penguasa Wilayah</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Jangan Lari Sendirian, Berlari & Rebut Wilayah <span className="text-orange-500">Bersama Komunitas!</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed">
            TORE bukan sekadar aplikasi, ini adalah gerakan ribuan pelari di seluruh Indonesia yang bersaing secara sehat, mengadakan event running bersama, dan membangun pertemanan baru.
          </p>
        </div>

        {/* Live Community Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-16">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm text-center">
            <span className="font-heading text-3xl sm:text-4xl font-black text-orange-500 block">50+</span>
            <span className="text-xs sm:text-sm font-semibold text-slate-600 mt-1 block">Komunitas Kota</span>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm text-center">
            <span className="font-heading text-3xl sm:text-4xl font-black text-emerald-500 block">12,500+</span>
            <span className="text-xs sm:text-sm font-semibold text-slate-600 mt-1 block">Member WA Active</span>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm text-center">
            <span className="font-heading text-3xl sm:text-4xl font-black text-blue-500 block">480+</span>
            <span className="text-xs sm:text-sm font-semibold text-slate-600 mt-1 block">Weekly Meetups</span>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm text-center">
            <span className="font-heading text-3xl sm:text-4xl font-black text-purple-500 block">100%</span>
            <span className="text-xs sm:text-sm font-semibold text-slate-600 mt-1 block">Support & Fun Run</span>
          </div>
        </div>

        {/* Photo Gallery Header & Category Filters */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <div>
            <h3 className="font-heading text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Camera className="w-6 h-6 text-orange-500" />
              Galeri Momen & Kegiatan Komunitas
            </h3>
            <p className="text-slate-500 text-xs sm:text-sm">
              Dokumentasi keseruan pelari TORE saat merebut teritori di berbagai daerah.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === cat
                    ? "bg-slate-900 text-white shadow"
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Photo Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              <div className="relative h-56 overflow-hidden bg-slate-100">
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-bold">
                    {photo.category}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                      photo.faction === "Oren"
                        ? "bg-orange-500 text-white"
                        : photo.faction === "Hijau"
                        ? "bg-emerald-500 text-white"
                        : "bg-blue-600 text-white"
                    }`}
                  >
                    Faksi {photo.faction}
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 font-medium mb-2">
                    <div className="flex items-center gap-1 text-slate-600">
                      <MapPin className="w-3.5 h-3.5 text-orange-500" />
                      <span>{photo.location}</span>
                    </div>
                    <span>{photo.members}</span>
                  </div>

                  <h4 className="font-heading text-lg font-bold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors">
                    {photo.title}
                  </h4>

                  <p className="text-slate-600 text-xs leading-relaxed italic">
                    &ldquo;{photo.caption}&rdquo;
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Dilaksanakan {photo.date}</span>
                  <span className="font-semibold text-orange-500">TORE Official Event</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* WhatsApp Community Groups Section */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
              <MessageSquare className="w-4 h-4" />
              <span>Gabung Grup WA Komunitas Kota</span>
            </div>
            <h3 className="font-heading text-3xl sm:text-4xl font-black text-white">
              Cari Komunitas TORE di <span className="text-emerald-400">Kotamu!</span>
            </h3>
            <p className="text-slate-300 text-sm mt-2">
              Dapatkan info jadwal lari bareng, strategi perebutan wilayah faksi, dan event eksklusif berhadiah di grup WhatsApp resmi regional.
            </p>

            {/* Search Input */}
            <div className="relative mt-6 max-w-md">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari kota (contoh: Jakarta, Bandung, Bali)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500 transition-all"
              />
            </div>
          </div>

          {/* WA Groups Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGroups.map((group) => (
              <div
                key={group.id}
                className="bg-slate-800/90 border border-slate-700/90 rounded-2xl p-6 flex flex-col justify-between hover:border-emerald-500/50 transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-heading font-bold text-base text-white">
                      {group.region}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase border ${group.badgeColor}`}
                    >
                      {group.faction}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 mb-1 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{group.members}</span>
                  </p>
                  <p className="text-xs text-slate-400 mb-4 flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-orange-400" />
                    <span>{group.activity}</span>
                  </p>
                </div>

                <a
                  href={group.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/20 transition-all group-hover:scale-98"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Join WA Komunitas</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-slate-800 text-center text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span>Kotamu belum ada di daftar? Ajukan pembuatan grup komunitas resmi baru!</span>
            <a
              href="https://wa.me/?text=Halo%20Admin%20TORE!%20Saya%20ingin%20mengajukan%20Grup%20WA%20Komunitas%20Resmi%20untuk%20kota%20saya."
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-emerald-400 font-bold hover:bg-slate-700 transition-colors"
            >
              + Ajukan Komunitas Kota Baru
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
