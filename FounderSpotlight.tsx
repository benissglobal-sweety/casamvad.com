import { motion, type Variants } from "framer-motion";
import { Linkedin, Award, Users, Briefcase } from "lucide-react";
import founderCrest from "@/assets/team/sajjan-beniwal-portrait.jpg";

const stats = [
  { icon: Award, label: "Years Experience", value: "10+" },
  { icon: Users, label: "Clients Served", value: "500+" },
  { icon: Briefcase, label: "Specialization", value: "GST · Audit · Tax" },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const FounderSpotlight = () => {
  return (
    <section id="founder" className="relative py-28 md:py-36 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="aurora-orb anim-drift-1 w-[560px] h-[560px] -top-32 left-1/2 -translate-x-1/2"
          style={{ background: "radial-gradient(circle, hsl(43 80% 50% / 0.18), transparent 65%)" }}
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="relative max-w-4xl mx-auto px-6 md:px-12 text-center"
      >
        <motion.div variants={itemVariants}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full gold-chip text-[11px] tracking-[0.25em] uppercase font-medium mb-8">
            Meet Our Leader
          </div>
        </motion.div>

        {/* Founder portrait hidden temporarily */}

        <motion.h2
          variants={itemVariants}
          className="font-serif text-3xl md:text-5xl font-bold text-foreground leading-tight mb-3"
        >
          CA <span className="text-gradient-gold">Sajjan Beniwal</span>
        </motion.h2>

        <motion.p variants={itemVariants} className="text-primary text-sm md:text-base font-medium tracking-[0.2em] uppercase mb-5">
          Founder &amp; Managing Partner
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10 font-light"
        >
          Building India's most trusted independent CA practice — guiding founders, families and
          enterprises through every stage of growth with clarity, rigour and integrity.
        </motion.p>

        {/* Stat row */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5 max-w-2xl mx-auto mb-10"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass rounded-xl p-5 transition-all duration-300 hover:border-primary/40 hover:-translate-y-1"
            >
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 mx-auto mb-3">
                <s.icon size={15} className="text-primary" />
              </div>
              <p className="font-serif text-xl md:text-2xl text-foreground font-bold">{s.value}</p>
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mt-1">
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.div variants={itemVariants} className="flex items-center justify-center gap-3">
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border text-muted-foreground hover:text-accent hover:border-accent/50 hover:bg-accent/5 transition-all duration-300 text-xs tracking-wider"
            aria-label="CA Sajjan Beniwal on LinkedIn"
          >
            <Linkedin size={13} /> Connect on LinkedIn
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default FounderSpotlight;
