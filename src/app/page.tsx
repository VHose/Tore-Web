import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import EmotionalBanner from "@/components/EmotionalBanner";
import PreRegisterSection from "@/components/PreRegisterSection";
import CommunitySection from "@/components/CommunitySection";
import LeaderboardSection from "@/components/LeaderboardSection";
import UpdatesSection from "@/components/UpdatesSection";
import MembershipSection from "@/components/MembershipSection";
import StoriesSection from "@/components/StoriesSection";
import FAQSection from "@/components/FAQSection";
import StrongCTASection from "@/components/StrongCTASection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      {/* Navigation Header */}
      <Navbar />

      {/* Hero Section / Dashboard Utama */}
      <HeroSection />

      {/* Emotional Storytelling & Copywriting Promo Banner */}
      <EmotionalBanner />

      {/* Lead Funnel TOFU: Pre-Registration VIP Access */}
      <PreRegisterSection />

      {/* Lead Funnel MOFU: Komunitas & WhatsApp Group */}
      <CommunitySection />

      {/* Leaderboard Section / Papan Peringkat */}
      <LeaderboardSection />

      {/* Information Update / Catatan Rilis */}
      <UpdatesSection />

      {/* Membership & Subscription Section */}
      <MembershipSection />

      {/* Stories / Cerita Pelari (Artikel Emosional) */}
      <StoriesSection />

      {/* FAQ Section / Pertanyaan Umum */}
      <FAQSection />

      {/* High-Converting Strong CTA Section */}
      <StrongCTASection />

      {/* Business Contact Section / Kontak Bisnis */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
