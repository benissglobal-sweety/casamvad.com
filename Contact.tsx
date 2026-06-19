import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import ContactSection from "@/components/ContactSection";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const Contact = () => {
  useEffect(() => {
    document.title = "Contact CA Samvad | Book a Consultation";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Get in touch with CA Samvad — book a free consultation with our Chartered Accountants and advisors.");
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="relative pt-32 md:pt-40 pb-8 md:pb-10 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div
            className="aurora-orb anim-drift-2 w-[500px] h-[500px] -top-32 right-0"
            style={{ background: "radial-gradient(circle, hsl(217 100% 50% / 0.14), transparent 65%)" }}
          />
        </div>
        <div className="relative max-w-[1200px] mx-auto px-6 md:px-12">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-foreground/70 hover:text-primary text-sm tracking-wide transition-colors"
            >
              <ArrowLeft size={16} /> Back to Home
            </Link>
          </motion.div>
        </div>
      </section>

      <ContactSection />

      <Footer />
      <WhatsAppWidget />
    </div>
  );
};

export default Contact;
