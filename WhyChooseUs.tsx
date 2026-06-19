import { motion, useInView, type Variants } from "framer-motion";
import { Target, Lock, Award, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const reasons = [
  { icon: Target, title: "Accuracy Driven", desc: "Meticulous attention to detail in every filing, audit, and financial report we deliver." },
  { icon: Lock, title: "Confidential & Secure", desc: "Your financial data is handled with the highest standards of privacy and security." },
  { icon: Award, title: "Expert Advisory", desc: "Seasoned professionals with deep expertise across taxation, compliance, and business law." },
  { icon: Zap, title: "Fast Turnaround", desc: "Timely delivery on every engagement — because your deadlines are our priority." },
];

const counterStats = [
  { value: 500, suffix: "+", label: "Clients Served" },
  { value: 10, suffix: "+", label: "Years of Excellence" },
  { value: 2000, suffix: "+", label: "Filings Completed" },
  { value: 100, suffix: "%", label: "Compliance Accuracy" },
];

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const Counter = ({ to, suffix }: { to: number; suffix: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.floor(eased * to));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setVal(to);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
};

const WhyChooseUs = () => {
  return (
    <section className="relative py-28 md:py-40 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="aurora-orb anim-drift-2 w-[500px] h-[500px] top-1/4 -left-32"
          style={{ background: "radial-gradient(circle, hsl(43 80% 50% / 0.18), transparent 65%)" }}
        />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
          <motion.div
            variants={headerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full gold-chip text-[11px] tracking-[0.25em] uppercase font-medium mb-6">
              Why CA Samvad
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground leading-tight mb-6">
              Built on <span className="text-gradient-gold">Trust</span>,<br />
              Driven by <span className="text-gradient-blue">Excellence</span>
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed mb-10">
              CA Samvad (Samvad &amp; Co. LLP) stands out as a trusted partner for all financial and
              compliance needs. With qualified CAs and CSs, a client-centric approach, and uncompromising
              transparency, we deliver value-driven solutions that go beyond services — supporting clients
              at every stage of growth.
            </p>

            {/* Animated counter strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-2 gap-px glass rounded-2xl overflow-hidden"
            >
              {counterStats.map((s) => (
                <div key={s.label} className="p-5 bg-background/40">
                  <p className="font-serif text-3xl md:text-4xl font-bold text-gradient-dual leading-none">
                    <Counter to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-muted-foreground text-[10px] mt-2 tracking-[0.25em] uppercase">
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="space-y-5"
            variants={listVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {reasons.map((r) => (
              <motion.div
                key={r.title}
                variants={itemVariants}
                className="glass glass-hover flex gap-5 p-6 rounded-2xl group cursor-default"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/10 border border-white/10 shrink-0 group-hover:from-primary/30 group-hover:to-accent/20 transition-colors">
                  <r.icon size={20} className="text-primary" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-1">{r.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{r.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
