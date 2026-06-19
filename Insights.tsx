import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, BookOpen, Bell, FileText, Calendar } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};
const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const insightCards = [
  { icon: BookOpen, title: "Articles & Guides", desc: "Practical guides on tax, GST, audit, and compliance — written by our experts." },
  { icon: Bell, title: "Tax Updates", desc: "Stay ahead of the latest amendments, notifications, and circulars from CBDT and CBIC." },
  { icon: FileText, title: "Case Studies", desc: "Real client outcomes — from incorporation to audit, advisory to litigation support." },
];

const Insights = () => {
  useEffect(() => {
    document.title = "Insights | CA Samvad — Tax & Compliance Knowledge Hub";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Expert insights on tax, GST, audit, and compliance from the CA Samvad team.");
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="relative pt-32 md:pt-40 pb-16 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div
            className="aurora-orb anim-drift-1 w-[500px] h-[500px] -top-32 -left-20"
            style={{ background: "radial-gradient(circle, hsl(43 80% 50% / 0.14), transparent 65%)" }}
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
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full gold-chip text-[11px] tracking-[0.25em] uppercase font-medium mb-6">
              Knowledge Hub
            </motion.div>
            <motion.h1 variants={fadeUp} className="font-serif text-4xl md:text-6xl font-bold text-foreground leading-tight mb-6 max-w-3xl">
              <span className="text-gradient-dual">Insights</span> from the CA Samvad team
            </motion.h1>
            <motion.p variants={fadeUp} className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl">
              Expert perspectives on tax, regulation, and finance — to help you stay informed and ahead.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="relative py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <motion.div
            className="grid md:grid-cols-3 gap-6"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {insightCards.map((c) => {
              const Icon = c.icon;
              return (
                <motion.div key={c.title} variants={fadeUp} className="glass glass-hover p-8 rounded-2xl">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/20 mb-5">
                    <Icon size={20} className="text-primary" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">{c.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{c.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            className="mt-16 text-center"
          >
            <p className="text-muted-foreground text-sm mb-6">
              New articles publishing soon. In the meantime, reach out for tailored guidance.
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

export default Insights;
