import type { Metadata } from "next";
import { Chakra_Petch, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const chakraPetch = Chakra_Petch({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-chakra",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TORE - Territory Ownership & running Experience | Rebut Wilayahmu",
  description: "Pengen punya wilayah sendiri dari kerja keras kita? Mari lari dengan Tore dan rebut wilayah kamu. | Hanya dengan lari kamu bisa punya wilayah sendiri.",
  keywords: ["TORE", "Running App", "Lari Gamifikasi", "Territory Ownership", "Rebut Wilayah Lari", "Aplikasi Lari Indonesia", "Leaderboard Lari"],
  authors: [{ name: "TORE Team" }],
  openGraph: {
    title: "TORE - Territory Ownership & running Experience",
    description: "Pengen punya wilayah sendiri dari kerja keras kita? Mari lari dengan Tore dan rebut wilayah kamu.",
    url: "https://tore.app",
    siteName: "TORE",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TORE - Territory Ownership & running Experience",
    description: "Hanya dengan lari kamu bisa punya wilayah sendiri. Mari lari dengan Tore!",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${chakraPetch.variable} ${plusJakartaSans.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-orange-500 selection:text-white flex flex-col">
        {children}
      </body>
    </html>
  );
}

