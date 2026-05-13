import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ReviewMarquee from "@/components/ReviewMarquee";
import PriceGrid from "@/components/PriceGrid";
import USPSection from "@/components/USPSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <ReviewMarquee />
        <PriceGrid />
        <USPSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
