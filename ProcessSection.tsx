import { motion, type Variants } from "framer-motion";
import { MessageSquare, ClipboardList, Cog, CheckCircle2 } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "Discovery Call",
    desc: "We listen, understand your goals, and identify the financial and compliance landscape unique to your business.",
  },
  {
    icon: ClipboardList,
    title: "Tailored Strategy",
    desc: "Our experts design a precise roadmap — covering tax planning, audits, filings, or advisory engagement.",
  },
  {
    icon: Cog,
    title: "Seamless Execution",
    desc: "We handle every detail with accuracy and timeliness, keeping you informed through transparent updates.",
  },
  {
    icon: CheckCircle2,
    title: "Ongoing Partnership",
    desc: "Year-round support so you stay compliant, optimized, and ready to scale with confidence.",
  },
];

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const stepVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" },
  }),
};

const lineVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 1.6, delay: 0.3, ease: "easeOut" } },
};

const ProcessSection = () => {
  return (
    <section id="process" className="relative py-28 md:py-40 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="aurora-orb anim-drift-2 w-[500px] h-[500px] top-1/2 right-0"
          style={{ background: "radial-gradient(circle, hsl(43 80% 50% / 0.15), transparent 65%)" }}
        />
        <div
          className="aurora-orb anim-drift-1 w-[460px] h-[460px] -top-20 -left-20"
          style={{ background: "radial-gradient(circle, hsl(217 100% 50% / 0.18), transparent 65%)" }}
        />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-2xl mx-auto text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full gold-chip text-[11px] tracking-[0.25em] uppercase font-medium mb-6">
            How We Work
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground leading-tight mb-6">
            A <span className="text-gradient-dual">Refined Process</span>,<br />
            Built Around You
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            Four steps. Zero friction. Complete clarity from the first conversation through years of partnership.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-px overflow-hidden">
            <motion.div
              className="h-full origin-left"
              style={{
                background:
                  "linear-gradient(90deg, transparent, hsl(217 100% 65% / 0.6), hsl(43 70% 55% / 0.6), transparent)",
              }}
              variants={lineVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-120px" }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6 relative">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                custom={i}
                variants={stepVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                className="relative text-center md:text-left"
              >
                {/* Numbered icon node */}
                <div className="flex md:block items-center gap-4 mb-5">
                  <div className="relative inline-flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full glass flex items-center justify-center mx-auto md:mx-0 anim-pulse-glow">
                      <step.icon size={28} className="text-primary" strokeWidth={1.5} />
                    </div>
                    <span
                      className="absolute -top-1 -right-1 w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center text-primary-foreground"
                      style={{ background: "var(--gradient-gold)" }}
                    >
                      {i + 1}
                    </span>
                  </div>
                </div>

                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
