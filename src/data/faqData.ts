export interface FAQItem {
  id: string;
  category: "Umum" | "Teknis & GPS" | "Kompetisi & Reset" | "Membership";
  question: string;
  answer: string;
}

export const FAQ_DATA: FAQItem[] = [
  {
    id: "faq-1",
    category: "Umum",
    question: "Apa itu TORE dan bagaimana cara kerjanya?",
    answer: "TORE (Territory Ownership & running Experience) adalah aplikasi pelacak lari berbasis gamifikasi. Setiap kali kamu berlari dengan GPS aktif, jalur lari yang kamu lewati akan membentuk poligon di peta real-time. Jika kamu menyelesaikan putaran rute tersebut, area di dalamnya sah menjadi wilayah kekuasaanmu yang ditandai dengan warna khas faksi pilihanmu."
  },
  {
    id: "faq-2",
    category: "Teknis & GPS",
    question: "Bagaimana jika ada orang yang curang memakai sepeda motor atau mobil?",
    answer: "TORE dilengkapi dengan Anti-Spoofing Machine Learning Engine v2. Algoritma kami menganalisis pola akselerasi, cadence, detak jantung (jika terhubung smartwatch), dan variasi pace. Jika terdeteksi kecepatan yang tidak masuk akal untuk olahraga lari/jalan, klaim wilayah secara otomatis dibatalkan dan akun terkena peringatan."
  },
  {
    id: "faq-3",
    category: "Kompetisi & Reset",
    question: "Bagaimana cara kerja reset Season setiap 3 bulan?",
    answer: "Untuk menjaga kompetisi tetap adil bagi pengguna baru maupun lama, seluruh wilayah di peta akan di-reset setiap 3 bulan (pergantian Season). Penguasa wilayah dengan area terluas di akhir season akan mendapatkan piala fisik, badge eksklusif di profil, serta reward sponsor. Semua runner memulai kembali dari titik nol di season baru!"
  },
  {
    id: "faq-4",
    category: "Teknis & GPS",
    question: "Apakah TORE bisa dihubungkan ke Strava atau Garmin?",
    answer: "Tentu saja! TORE mendukung sinkronisasi 2-arah secara otomatis dengan Strava, Garmin Connect, Apple Health, dan Google Fit. Kamu bisa berlari menggunakan jam tangan Garmin atau Apple Watch, dan aktivitas tersebut langsung terhubung untuk mengklaim wilayah di aplikasi TORE."
  },
  {
    id: "faq-5",
    category: "Umum",
    question: "Apa yang terjadi jika wilayah saya direbut oleh pelari lain?",
    answer: "Jika pelari lain berlari menimpa rute wilayahmu dengan jarak & kestabilan yang lebih tinggi, warna wilayah di peta akan berubah menjadi warna faksi mereka. Kamu akan menerima notifikasi: 'Wilayahmu di Rute Taman Kota baru saja direbut!'. Kamu bisa langsung berlari kembali untuk merebutnya ulang!"
  },
  {
    id: "faq-6",
    category: "Membership",
    question: "Apakah saya bisa menggunakan TORE secara gratis tanpa langganan?",
    answer: "Ya, 100% Gratis! Akun gratis sudah mencakup fitur utama pelacakan GPS, penguasaan wilayah dasar hingga 15 km², akses ke leaderboard publik, dan partisipasi season. Akun Pro/Premium ditujukan bagi pelari yang ingin kustomisasi warna khusus, analitik mendalam, dan bonus multiplier."
  }
];
