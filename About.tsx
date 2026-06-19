import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, type Variants } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Phone,
  Users,
  MessageSquare,
  ClipboardList,
  Cog,
  CheckCircle2,
  Shield,
  Award,
  Heart,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import aboutHero from "@/assets/about-hero.jpg";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const stats = [
  { value: 10, suffix: "+", label: "Years of Experience" },
  { value: 500, suffix: "+", label: "Clients Served" },
  { value: 2000, suffix: "+", label: "Filings Completed" },
  { value: 100, suffix: "%", label: "Compliance Rate" },
];

const approach = [
  { icon: MessageSquare, title: "Understand", desc: "We start with a meaningful dialogue to learn your business, goals, and challenges." },
  { icon: ClipboardList, title: "Strategize", desc: "We design a tailored roadmap aligned with regulations and your growth objectives." },
  { icon: Cog, title: "Execute", desc: "We deliver with precision, transparency, and timely communication at every step." },
  { icon: CheckCircle2, title: "Support", desc: "We stay with you year-round — proactive, responsive, and always one call away." },
];

const values = [
  { icon: Shield, title: "Integrity First", desc: "Honest counsel and uncompromising ethics in every engagement." },
  { icon: Award, title: "Deep Expertise", desc: "Qualified CAs, CSs, and finance professionals with real-world depth." },
  { icon: Heart, title: "Client-Centric", desc: "Your success is the measure of ours — always tailored, never templated." },
];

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

const About = () => {
  useEffect(() => {
    document.title = "About CA Samvad | Chartered Accountants & Advisors";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Learn about CA Samvad — a trusted Chartered Accountancy firm built on integrity, expertise, and a client-centric approach.");
  }, []);

  const handleCta = () => {
    window.location.href = "/contact";
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={aboutHero}
            alt="CA Samvad corporate office"
            className="w-full h-full object-cover"
            width={1600}
            height={900}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/70 to-black/80 dark:from-black/75 dark:via-black/60 dark:to-black/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-6 md:px-12">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}>
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-white/70 hover:text-primary text-sm tracking-wide transition-colors mb-8"
              >
                <ArrowLeft size={16} /> Back to Home
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/15 border border-primary/30 backdrop-blur text-primary text-[11px] tracking-[0.3em] uppercase font-medium mb-6"
            >
              Who We Are
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-serif text-4xl md:text-6xl font-bold text-white leading-tight mb-6 max-w-3xl"
              style={{ textShadow: "0 2px 24px rgba(0,0,0,0.5)" }}
            >
              About <span className="text-gradient-gold">CA Samvad</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-white/85 text-lg md:text-xl leading-relaxed max-w-2xl"
              style={{ textShadow: "0 1px 12px rgba(0,0,0,0.5)" }}
            >
              A meaningful dialogue with every client.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Description */}
      <section className="relative py-16 md:py-24">
        <div className="max-w-[900px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.div
              variants={fadeUp}
              className="text-primary text-xs tracking-[0.35em] uppercase font-medium mb-4"
            >
              Who We Are
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight mb-8"
            >
              Trusted advisors. <span className="text-gradient-dual">Engineered for clarity.</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-foreground/85 text-lg leading-[1.85] mb-6">
              <strong className="text-foreground">CA Samvad</strong>, operating as <strong className="text-foreground">Samvad &amp; Co. LLP</strong>,
              is a professionally managed Chartered Accountancy firm delivering financial,
              taxation, and advisory services across India.
            </motion.p>
            <motion.p variants={fadeUp} className="text-foreground/85 text-lg leading-[1.85] mb-6">
              The name <em>Samvad</em> reflects our philosophy — a meaningful dialogue with clients to
              understand their unique needs and craft tailored strategies that align with their goals
              while ensuring compliance with evolving regulatory frameworks.
            </motion.p>
            <motion.p variants={fadeUp} className="text-foreground/85 text-lg leading-[1.85]">
              From audits and GST to incorporation and advisory, we combine technical depth with
              practical insight to help startups, SMEs, corporates, and individuals make confident,
              informed decisions.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-16 md:py-24 bg-muted/30">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="max-w-2xl mb-14"
          >
            <div className="text-primary text-xs tracking-[0.35em] uppercase font-medium mb-4">
              By the Numbers
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight">
              A track record of <span className="text-gradient-dual">trust and precision</span>.
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-5"
          >
            {stats.map((s) => (
              <motion.div
                key={s.label}
                variants={fadeUp}
                className="glass glass-hover rounded-2xl p-7 text-center"
              >
                <p className="font-serif text-4xl md:text-5xl font-bold text-gradient-dual leading-none">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="text-muted-foreground text-[11px] mt-3 tracking-[0.25em] uppercase">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Approach */}
      <section id="approach" className="relative py-16 md:py-24 scroll-mt-24">

        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="max-w-2xl mb-14"
          >
            <div className="text-primary text-xs tracking-[0.35em] uppercase font-medium mb-4">
              Our Approach
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Four steps. <span className="text-gradient-dual">Total clarity.</span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="grid sm:grid-cols-2 md:grid-cols-4 gap-5"
          >
            {approach.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  variants={fadeUp}
                  className="relative p-7 rounded-2xl border border-border bg-card hover:border-primary/40 transition-colors"
                >
                  <div className="text-primary/30 font-serif text-4xl font-bold mb-3">
                    0{i + 1}
                  </div>
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-primary/10 mb-5">
                    <Icon size={20} className="text-primary" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-16 md:py-24 bg-muted/30">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="max-w-2xl mb-14"
          >
            <div className="text-primary text-xs tracking-[0.35em] uppercase font-medium mb-4">
              Our Values
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight">
              The principles that <span className="text-gradient-dual">guide our work</span>.
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="grid md:grid-cols-3 gap-5"
          >
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  variants={fadeUp}
                  className="glass glass-hover p-7 rounded-2xl"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/20 mb-5">
                    <Icon size={20} className="text-primary" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                    {v.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Team CTA */}
      <section className="relative py-16 md:py-24">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="glass rounded-3xl p-10 md:p-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8"
          >
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full gold-chip text-[11px] tracking-[0.25em] uppercase font-medium mb-5">
                Our People
              </div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground leading-tight mb-3">
                Meet the experts behind <span className="text-gradient-gold">CA Samvad</span>.
              </h3>
              <p className="text-muted-foreground text-base leading-relaxed">
                Qualified CAs, CSs, and finance professionals dedicated to your success.
              </p>
            </div>
            <Link
              to="/#partners"
              className="btn-glow-gold inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-full shrink-0"
            >
              <Users size={16} /> Meet Our Team
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-20 md:py-28">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="cta-card relative rounded-3xl p-10 md:p-16 text-center overflow-hidden"
          >
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/15 border border-primary/30 text-primary text-[11px] tracking-[0.3em] uppercase font-medium mb-6">
                <CheckCircle2 size={14} /> Let's Talk
              </div>
              <h3 className="font-serif text-3xl md:text-5xl font-bold text-foreground leading-tight mb-5">
                Start a <span className="text-gradient-dual">meaningful conversation</span>.
              </h3>
              <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto mb-8">
                Book a free consultation and discover how CA Samvad can support your financial journey.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button onClick={handleCta} className="btn-glow-gold inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-full">
                  <Calendar size={16} /> Book Consultation
                </button>
                <Link
                  to="/contact"
                  className="btn-ghost-line inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-full"
                >
                  <Phone size={16} /> Contact Us <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      <WhatsAppWidget />
    </div>
  );
};

export default About;
