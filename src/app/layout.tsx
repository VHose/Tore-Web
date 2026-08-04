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
  metadataBase: new URL("https://tore-web.vercel.app"),
  title: "TORE - Territory Ownership & running Experience | Rebut Wilayahmu",
  description:
    "Pengen punya wilayah sendiri dari kerja keras kita? Mari lari dengan Tore dan rebut wilayah kamu. | Hanya dengan lari kamu bisa punya wilayah sendiri.",
  keywords: [
    "TORE",
    "TORE Running App",
    "Running App Indonesia",
    "Lari Gamifikasi",
    "Territory Ownership",
    "Rebut Wilayah Lari",
    "Aplikasi Lari Indonesia",
    "Leaderboard Lari",
    "Komunitas Pelari",
  ],
  authors: [{ name: "TORE Team" }],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "VpKwTz6CzR2-Si9jNIBW1IwAgOxNOYiWN7sfYPPQAsY",
  },
  openGraph: {
    title: "TORE - Territory Ownership & running Experience | Rebut Wilayahmu",
    description:
      "Pengen punya wilayah sendiri dari kerja keras kita? Mari lari dengan Tore dan rebut wilayah kamu.",
    url: "https://tore-web.vercel.app",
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
  // Structured Data (Schema.org JSON-LD) for Google Rich Results
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "TORE",
    operatingSystem: "iOS, Android",
    applicationCategory: "SportsApplication",
    description:
      "Territory Ownership & running Experience (TORE) mengubah setiap kilometer lari menjadi ajang perebutan wilayah interaktif.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "IDR",
    },
    url: "https://tore-web.vercel.app",
  };

  return (
    <html
      lang="id"
      className={`${chakraPetch.variable} ${plusJakartaSans.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-orange-500 selection:text-white flex flex-col">
        {children}
      </body>
    </html>
  );
}
