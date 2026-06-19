import { motion, type Variants } from "framer-motion";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";

const ctaVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: "easeOut" } },
};

const CTASection = () => {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          variants={ctaVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="cta-card relative overflow-hidden rounded-3xl glass p-10 md:p-20 text-center"
        >
          {/* Decorative glow — toned for both themes */}
          <div
            className="aurora-orb anim-drift-1 w-[400px] h-[400px] -top-32 -left-20 opacity-70 dark:opacity-100"
            style={{ background: "radial-gradient(circle, hsl(217 100% 60% / 0.35), transparent 65%)" }}
          />
          <div
            className="aurora-orb anim-drift-2 w-[400px] h-[400px] -bottom-32 -right-20 opacity-70 dark:opacity-100"
            style={{ background: "radial-gradient(circle, hsl(43 80% 55% / 0.35), transparent 65%)" }}
          />

          <div className="relative">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full blue-chip text-[11px] tracking-[0.25em] uppercase font-medium mb-6">
              Get Started Today
            </div>

            <h2 className="font-serif text-3xl md:text-6xl font-bold text-foreground leading-[1.05] mb-6">
              Ready to <span className="text-gradient-gold">Simplify</span> Your<br />
              Financial Journey?
            </h2>

            <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10">
              Speak with a CA Samvad expert today. Discover how the right financial partner can transform
              your compliance, taxation, and growth strategy.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.button
                onClick={() => scrollTo("contact")}
                whileTap={{ scale: 0.97 }}
                className="btn-glow-gold inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold rounded-full"
              >
                Book Free Consultation <ArrowRight size={16} />
              </motion.button>

              <motion.a
                href="tel:+919138576821"
                whileTap={{ scale: 0.97 }}
                className="btn-ghost-line inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold rounded-full backdrop-blur-sm"
              >
                <Phone size={16} /> +91 91385 76821
              </motion.a>

              <motion.a
                href="https://wa.me/919138576821"
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl hover:brightness-110 transition-all"
              >
                <MessageCircle size={16} /> WhatsApp
              </motion.a>
            </div>

            <p className="text-muted-foreground text-xs mt-8">
              No obligation · Response within 24 hours · Trusted by 500+ businesses
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
