import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import { services } from "@/data/services";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};
const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const Services = () => {
  useEffect(() => {
    document.title = "Services | CA Samvad — Chartered Accountants";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Explore CA Samvad's full range of CA services — income tax, GST, audit, incorporation, compliance, and advisory.");
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 md:pt-40 pb-16 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div
            className="aurora-orb anim-drift-1 w-[500px] h-[500px] -top-32 right-0"
            style={{ background: "radial-gradient(circle, hsl(217 100% 50% / 0.15), transparent 65%)" }}
          />
          <div
            className="aurora-orb anim-drift-2 w-[420px] h-[420px] bottom-0 -left-32"
            style={{ background: "radial-gradient(circle, hsl(43 80% 50% / 0.13), transparent 65%)" }}
          />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-6 md:px-12">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}>
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-foreground/70 hover:text-primary text-sm tracking-wide transition-colors mb-8"
              >
                <ArrowLeft size={16} /> Back to Home
              </Link>
            </motion.div>
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full blue-chip text-[11px] tracking-[0.25em] uppercase font-medium mb-6"
            >
              What We Do
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="font-serif text-4xl md:text-6xl font-bold text-foreground leading-tight mb-6 max-w-3xl"
            >
              Comprehensive <span className="text-gradient-dual">Financial Services</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl"
            >
              From taxation and audit to incorporation and advisory — every service is delivered with
              accuracy, expertise, and a client-first mindset.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="relative py-12 md:py-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <motion.div key={s.slug} variants={fadeUp} whileHover={{ y: -4 }}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="glass glass-hover relative p-8 md:p-10 group cursor-pointer text-left rounded-2xl overflow-hidden block h-full"
                  >
                    <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-br from-primary/20 to-accent/10 border border-white/10 group-hover:from-primary/30 group-hover:to-accent/20 transition-colors">
                      <Icon size={22} className="text-primary" strokeWidth={1.75} />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{s.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">{s.shortDesc}</p>
                    <div className="flex items-center gap-2 text-primary text-xs tracking-[0.2em] uppercase font-medium opacity-80 group-hover:opacity-100 transition-opacity">
                      <span>View Details</span>
                      <ArrowRight size={14} strokeWidth={1.75} className="transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 md:py-28">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="cta-card relative rounded-3xl p-10 md:p-16 text-center overflow-hidden"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/15 border border-primary/30 text-primary text-[11px] tracking-[0.3em] uppercase font-medium mb-6">
              <CheckCircle2 size={14} /> Ready to Get Started?
            </div>
            <h3 className="font-serif text-3xl md:text-5xl font-bold text-foreground leading-tight mb-5">
              Let's find the right <span className="text-gradient-dual">service for you</span>.
            </h3>
            <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto mb-8">
              Book a free 15-minute consultation and get clarity on your next step.
            </p>
            <Link
              to="/contact"
              className="btn-glow-gold inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-full"
            >
              <Calendar size={16} /> Book Consultation
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
      <WhatsAppWidget />
    </div>
  );
};

export default Services;
