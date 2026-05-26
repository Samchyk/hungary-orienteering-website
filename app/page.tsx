import Header from '@/components/header';
import Footer from '@/components/footer';
import HeroSection from '@/components/hero-section';
import FundamentalsSection from '@/components/fundamentals-section';
import FactsSection from '@/components/facts-section';
import HistoryPreviewSection from '@/components/history-preview-section';
import TypesSection from '@/components/types-section';
import EquipmentSection from '@/components/equipment-section';
import BlogPreviewSection from '@/components/blog-preview-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <FundamentalsSection />
        <HistoryPreviewSection />
        <TypesSection />
        <FactsSection />
        <EquipmentSection />
        <BlogPreviewSection />
      </main>
      <Footer />
    </div>
  );
}
