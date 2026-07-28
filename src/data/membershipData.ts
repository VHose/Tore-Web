export interface MembershipFeature {
  feature: string;
  free: string | boolean;
  premium: string | boolean;
  tooltip?: string;
}

export const MEMBERSHIP_FEATURES: MembershipFeature[] = [
  {
    feature: "Klaim & Penguasaan Wilayah GPS Base",
    free: "Wilayah Dasar (Maks 15 km²)",
    premium: "Wilayah Tanpa Batas",
    tooltip: "Luas wilayah maksimal yang dapat aktif dikuasai bersamaan."
  },
  {
    feature: "Warna & Tema Peta Kustom",
    free: "Warna Standard (Oren / Hijau)",
    premium: "12+ Theme Eksklusif (Neon, Crimson, Gold, Dark Glass)",
    tooltip: "Personalisasi warna kekuasaanmu di peta agar menonjol dari runner lain."
  },
  {
    feature: "Notifikasi Suara Real-time (Audio Announcer)",
    free: "Dasar",
    premium: "Suara Kustom & Peringatan Musuh Dekat",
    tooltip: "Suara penyemangat dan peringatan instan saat wilayahmu dimasuki pesaing."
  },
  {
    feature: "Analitik Performa & Riwayat Lari",
    free: "30 Hari Terakhir",
    premium: "Analitik Lengkap Tanpa Batas + Export GPX/TCX",
    tooltip: "Statistik elevasi, pace zone, heatmaps, dan perkembangan bulanan."
  },
  {
    feature: "Prioritas Sinkronisasi GPS & Jam Tangan",
    free: "Standar",
    premium: "Prioritas Tinggi (Instant Sync)",
    tooltip: "Proses pemutakhiran peta tanpa antrean server."
  },
  {
    feature: "Perlindungan Wilayah (Territory Shield)",
    free: false,
    premium: "1 Shield / Bulan",
    tooltip: "Kunci wilayah utama dari pengambilalihan musuh selama 48 jam."
  },
  {
    feature: "Badge Profile & Gelar Eksklusif Premium",
    free: false,
    premium: true,
    tooltip: "Mahkota emas dan icon verifikasi di Leaderboard publik."
  },
  {
    feature: "Bonus Poin Peringkat Musiman (Season Multiplier)",
    free: "1x",
    premium: "1.5x Multiplier",
    tooltip: "Mendapatkan poin peringkat 50% lebih cepat setiap sesi lari."
  }
];

export const PRICING_PLANS = {
  free: {
    name: "Pengembara (Free)",
    priceMonthly: "Rp 0",
    priceAnnual: "Rp 0",
    period: "selamanya",
    description: "Cocok untuk pelari kasual yang ingin mencoba sensasi merebut wilayah pertama mereka.",
    badge: "Gratis Selamanya",
    buttonText: "Mulai Gratis Sekarang",
    highlight: false
  },
  premium: {
    name: "Penguasa (Pro Member)",
    priceMonthly: "Rp 49.000",
    priceAnnual: "Rp 39.000",
    period: "/ bulan",
    annualSavings: "Hemat 20% (Dibayar Rp 468.000/tahun)",
    description: "Untuk pelari kompetitif yang ingin mendominasi wilayah kota dan menikmati fitur kustomisasi penuh.",
    badge: "Paling Populer",
    buttonText: "Coba Pro 14 Hari Gratis",
    highlight: true
  }
};
