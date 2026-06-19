import { motion, useScroll, useTransform, AnimatePresence, type Variants } from "framer-motion";
import { ArrowRight, Calendar, ChevronDown, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: "500+", label: "Clients Served" },
  { value: "10+", label: "Years Experience" },
  { value: "PAN India", label: "Coverage" },
  { value: "100%", label: "Compliance" },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

type Particle = { id: number; left: string; top: string; size: number; delay: number; duration: number; opacity: number };

const ROTATING_PHRASES = [
  "Helping Businesses Grow",
  "Tax. Compliance. Advisory.",
  "Trusted Financial Experts",
];

const DRIFT_KEYWORDS = ["GST", "Audit", "Tax", "Compliance", "Advisory", "ROC", "TDS", "Income Tax"];

const HeroSection = () => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPhraseIdx((i) => (i + 1) % ROTATING_PHRASES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yContent = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const next: Particle[] = Array.from({ length: 26 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: 1 + Math.random() * 2.5,
      delay: Math.random() * 6,
      duration: 8 + Math.random() * 10,
      opacity: 0.25 + Math.random() * 0.55,
    }));
    setParticles(next);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-background"
    >
      {/* Animated gradient background */}
      <motion.div className="absolute inset-0 bg-gradient-hero" style={{ y: yBg }} aria-hidden />

      {/* Drifting aurora orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        <div
          className="aurora-orb anim-drift-1 w-[520px] h-[520px] -top-32 -left-24"
          style={{ background: "radial-gradient(circle, hsl(217 100% 55% / 0.55), transparent 65%)" }}
        />
        <div
          className="aurora-orb anim-drift-2 w-[460px] h-[460px] top-1/3 -right-24"
          style={{ background: "radial-gradient(circle, hsl(43 80% 55% / 0.4), transparent 65%)" }}
        />
        <div
          className="aurora-orb anim-float w-[380px] h-[380px] bottom-0 left-1/3"
          style={{ background: "radial-gradient(circle, hsl(217 100% 65% / 0.3), transparent 65%)" }}
        />
      </div>

      {/* Subtle grid */}
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-60" aria-hidden />

      {/* Drifting keywords background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden>
        {DRIFT_KEYWORDS.map((kw, i) => {
          const left = `${(i * 13 + 7) % 90}%`;
          const top = `${(i * 17 + 12) % 80}%`;
          const dur = 22 + (i % 5) * 4;
          return (
            <motion.span
              key={kw}
              className="absolute font-serif font-bold text-foreground"
              style={{
                left,
                top,
                fontSize: `${3.5 + (i % 4)}rem`,
                opacity: 0.06,
                filter: "blur(1px)",
                letterSpacing: "-0.02em",
              }}
              animate={{ x: [0, 30, -10, 0], y: [0, -20, 10, 0] }}
              transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
            >
              {kw}
            </motion.span>
          );
        })}
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        {particles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              background: p.id % 3 === 0
                ? "hsl(43 80% 65%)"
                : p.id % 3 === 1
                ? "hsl(217 100% 75%)"
                : "hsl(0 0% 100%)",
              boxShadow: p.id % 2 === 0
                ? "0 0 8px hsl(43 80% 65% / 0.7)"
                : "0 0 8px hsl(217 100% 75% / 0.7)",
              opacity: p.opacity,
            }}
            animate={{ y: [0, -40, 0], opacity: [p.opacity, p.opacity * 0.4, p.opacity] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent pointer-events-none" aria-hidden />

      {/* Content */}
      <motion.div
        style={{ y: yContent, opacity }}
        className="max-w-[1400px] mx-auto relative z-10 px-6 md:px-12 w-full pt-36 pb-24"
      >
        <motion.div
          className="max-w-3xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full gold-chip text-[11px] tracking-[0.25em] uppercase font-medium mb-8"
          >
            <Sparkles size={12} className="text-primary" />
            Chartered Accountants & Advisors
          </motion.div>

          <motion.h1
            className="font-serif text-[clamp(2.75rem,7vw,5.75rem)] font-bold leading-[1.02] text-foreground mb-5"
            variants={itemVariants}
          >
            Simplifying <span className="text-gradient-gold">Tax</span>,
            <br />
            Maximizing <span className="text-gradient-blue">Growth</span>.
          </motion.h1>

          {/* Rotating tagline */}
          <motion.div
            variants={itemVariants}
            className="h-9 md:h-10 mb-7 overflow-hidden flex items-center"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={phraseIdx}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif italic text-xl md:text-2xl text-primary/90 tracking-tight"
              >
                {ROTATING_PHRASES[phraseIdx]}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-xl mb-10 font-light"
          >
            CA Samvad — a premier Chartered Accountancy firm delivering precise tax,
            audit, compliance and advisory services to ambitious businesses across India.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
            <motion.button
              onClick={() => scrollTo("contact")}
              className="btn-glow-gold inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-full"
              whileTap={{ scale: 0.97 }}
            >
              <Calendar size={16} /> Book Consultation
            </motion.button>

            <motion.button
              onClick={() => scrollTo("services")}
              className="btn-ghost-line inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-full backdrop-blur-sm"
              whileTap={{ scale: 0.97 }}
            >
              Get Started <ArrowRight size={16} />
            </motion.button>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex items-center gap-6 text-xs text-muted-foreground"
          >
            <div className="flex -space-x-2">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-background"
                  style={{
                    background: i % 2
                      ? "linear-gradient(135deg, hsl(43 80% 60%), hsl(43 60% 40%))"
                      : "linear-gradient(135deg, hsl(217 100% 65%), hsl(220 90% 45%))",
                  }}
                />
              ))}
            </div>
            <span>
              <span className="text-foreground font-semibold">500+ businesses</span> trust CA Samvad with their finances
            </span>
          </motion.div>
        </motion.div>

        {/* Trust Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: "easeOut" }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px glass rounded-2xl overflow-hidden"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.3 + i * 0.08 }}
              className="p-7 md:p-9 text-center bg-background/40"
            >
              <p className="font-serif text-3xl md:text-4xl text-gradient-gold font-bold">{stat.value}</p>
              <p className="text-muted-foreground text-[11px] mt-2 tracking-[0.25em] uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
