import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import AboutSection from "@/components/AboutSection";
import GallerySection from "@/components/GallerySection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";
import FloatingBubbles from "@/components/FloatingBubbles";

const Index = () => (
  <div className="relative min-h-screen overflow-x-hidden">
    <FloatingBubbles />
    <Navbar />
    <HeroSection />
    <div id="features"><FeaturesSection /></div>
    <div id="about"><AboutSection /></div>
    <div id="gallery"><GallerySection /></div>
    <div id="contact"><ContactSection /></div>
    <FooterSection />
  </div>
);

export default Index;
