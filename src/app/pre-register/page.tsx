import Navbar from "@/components/Navbar";
import PreRegisterSection from "@/components/PreRegisterSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Pre-Register Season 5 | TORE Running App",
  description: "Daftar VIP Early Access Season 5 TORE. Dapatkan Pioneer Badge, +500 Bonus Territorial Power, dan undian Official TORE Jersey!",
};

export default function PreRegisterPage() {
  return (
    <main className="min-h-screen bg-slate-900 text-white flex flex-col font-sans selection:bg-orange-500 selection:text-white pt-16">
      <Navbar />
      <PreRegisterSection />
      <div className="bg-white text-slate-900">
        <FAQSection />
      </div>
      <Footer />
    </main>
  );
}
