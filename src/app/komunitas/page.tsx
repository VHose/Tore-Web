import Navbar from "@/components/Navbar";
import CommunitySection from "@/components/CommunitySection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Komunitas Pelari & Grup WhatsApp | TORE Running App",
  description: "Gabung dengan 50+ komunitas pelari TORE di berbagai kota Indonesia. Temukan teman lari faksi dan join grup WhatsApp resmi!",
};

export default function KomunitasPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-orange-500 selection:text-white pt-16">
      <Navbar />
      <CommunitySection />
      <FAQSection />
      <Footer />
    </main>
  );
}
