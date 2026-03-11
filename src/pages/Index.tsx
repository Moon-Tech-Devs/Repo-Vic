import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import AboutSection from "@/components/AboutSection";
import BenefitsSection from "@/components/BenefitsSection";
import AppointmentSection from "@/components/AppointmentSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";
import FloatingBubbles from "@/components/FloatingBubbles";

const Index = () => (
  <div className="relative min-h-screen overflow-x-hidden">
    <FloatingBubbles />
    <Navbar />
    <HeroSection />
    <div id="services"><FeaturesSection /></div>
    <div id="about"><AboutSection /></div>
    <div id="benefits"><BenefitsSection /></div>
    <div id="appointment"><AppointmentSection /></div>
    <div id="testimonials"><TestimonialsSection /></div>
    <div id="contact"><ContactSection /></div>
    <FooterSection />
  </div>
);

export default Index;
