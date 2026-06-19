import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
// import FounderSpotlight from "@/components/FounderSpotlight"; // hidden
import PartnersSection from "@/components/PartnersSection";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <AboutSection />
    <ServicesSection />
    <WhyChooseUs />
    <ProcessSection />
    <TestimonialsSection />
    {/* <FounderSpotlight /> */}
    <PartnersSection />
    <CTASection />
    <ContactSection />
    <Footer />
    <WhatsAppWidget />
  </div>
);

export default Index;
