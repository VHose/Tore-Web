export interface UpdateRelease {
  version: string;
  date: string;
  isLatest?: boolean;
  title: string;
  highlights: string[];
  bugFixes: string[];
  upcomingFeatures: string[];
}

export const UPDATES_DATA: UpdateRelease[] = [
  {
    version: "v2.4.0",
    date: "15 Juli 2026",
    isLatest: true,
    title: "Update Musim 4: Urban Conquest & Anti-GPS Spoofing Engine v2",
    highlights: [
      "Fitur baru: Squad Territory Battles (Gabung club dan rebut kota bersama-sama)",
      "Peningkatan presisi GPS hingga 99.4% pada area perkotaan yang padat gedung tinggi",
      "Pilihan kustomisasi warna wilayah baru untuk Member Premium (Neon Lime, Sunset Crimson, Midnight Purple)",
      "Audio Marker Announcer: Notifikasi suara real-time saat kamu baru saja merebut jalan musuh"
    ],
    bugFixes: [
      "Perbaikan masalah sync background tracking pada iOS 18 dan Android 15",
      "Mengatasi bug penhitungan luasan wilayah yang tumpang tindih saat koneksi lemah",
      "Optimasi konsumsi baterai hingga 22% lebih hemat saat pelacakan GPS aktif"
    ],
    upcomingFeatures: [
      "Integrasi Native Apple Watch & Garmin Connect untuk klaim wilayah tanpa perlu membawa smartphone",
      "Fitur 'Territory Shield' temporer untuk melindungi area favorit dari serbuan runner rival",
      "Event Season 5: Global City Rivalry (Konfrontasi Antar Kota)"
    ]
  },
  {
    version: "v2.3.1",
    date: "28 Mei 2026",
    title: "Pemberdayaan Leaderboard Lokal & Strava Sync Real-time",
    highlights: [
      "Integrasi otomatis 2-arah dengan Strava & Apple Health",
      "Filter Leaderboard berbasis Kecamatan & Kota untuk persaingan skala lingkungan rumah",
      "Sistem Lencana Prestasi (Badges) untuk pencapaian jarak dan wilayah berturut-turut"
    ],
    bugFixes: [
      "Memperbaiki penundaan update status leaderboard saat jam sibuk (06:00 - 08:00 WIB)",
      "Perbaikan tampilan mode gelap pada grafik analitik mingguan"
    ],
    upcomingFeatures: [
      "Sistem Squad / Clan untuk pertarungan beregu"
    ]
  },
  {
    version: "v2.2.0",
    date: "10 April 2026",
    title: "Peluncuran Season 3 Reset & Algoritma Fair Claiming",
    highlights: [
      "Algoritma perhitungan luas wilayah baru berdasarkan Kecepatan Pace Valid (Mencegah klaim dari kendaraan bermotor)",
      "Mode Tantangan Harian (Daily Conquest Missions) dengan hadiah poin keanggotaan"
    ],
    bugFixes: [
      "Mengeliminasi kasus pemalsuan lokasi GPS dengan Machine Learning Detection",
      "Peningkatan kecepatan loading peta 3x lebih cepat"
    ],
    upcomingFeatures: [
      "Dukungan notifikasi suara saat berlari"
    ]
  }
];
