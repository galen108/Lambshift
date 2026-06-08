import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import SerenitySection from "@/components/SerenitySection";
import SermonSection from "@/components/SermonSection";
import RevelationSection from "@/components/RevelationSection";
import EndEmergeSection from "@/components/EndEmergeSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050510] overflow-x-hidden">
      <Navigation />
      <Hero />
      <div className="section-divider" />
      <SerenitySection />
      <div className="section-divider" />
      <SermonSection />
      <div className="section-divider" />
      <RevelationSection />
      <div className="section-divider" />
      <EndEmergeSection />
      <Footer />
    </main>
  );
}
