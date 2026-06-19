import { useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, Phone, CheckCircle2, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import { getServiceBySlug, services } from "@/data/services";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [slug]);

  if (!service) {
    return <Navigate to="/" replace />;
  }

  const Icon = service.icon;
  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  const handleCta = () => {
    window.location.href = "/contact";
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero — theme-aware overlay for clean readability in both modes */}
      <section className="relative pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={service.banner}
            alt={service.title}
            className="w-full h-full object-cover dark:brightness-100 brightness-[0.85]"
            width={1600}
            height={900}
          />
          {/* Dark mode overlay */}
          <div className="absolute inset-0 hidden dark:block bg-gradient-to-br from-black/75 via-black/55 to-black/70" />
          <div className="absolute inset-0 hidden dark:block bg-gradient-to-t from-background via-background/40 to-transparent" />
          {/* Light mode overlay — soft white wash for legibility */}
          <div className="absolute inset-0 dark:hidden bg-gradient-to-br from-white/85 via-white/75 to-white/85" />
          <div className="absolute inset-0 dark:hidden bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-6 md:px-12">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-foreground/70 hover:text-primary text-sm tracking-wide transition-colors mb-8"
              >
                <ArrowLeft size={16} /> Back to Services
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/15 border border-primary/30 backdrop-blur text-primary text-[11px] tracking-[0.3em] uppercase font-medium mb-6"
            >
              <Icon size={14} strokeWidth={2} />
              CA Samvad Service
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-serif text-4xl md:text-6xl font-bold text-foreground leading-tight mb-6 max-w-3xl dark:[text-shadow:0_2px_24px_rgba(0,0,0,0.5)]"
            >
              {service.title}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-foreground/75 text-lg md:text-xl leading-relaxed max-w-2xl mb-10 dark:text-white/85 dark:[text-shadow:0_1px_12px_rgba(0,0,0,0.5)]"
            >
              {service.heroSubtitle}
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <button onClick={handleCta} className="btn-glow-gold inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-full">
                <Calendar size={16} /> Book Consultation
              </button>
              <a
                href="tel:+919138576821"
                className="btn-ghost-line inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium"
              >
                <Phone size={16} /> Talk to an Expert
              </a>
              <a
                href="https://wa.me/919138576821"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-[#25D366] text-white shadow-lg hover:brightness-110 transition-all"
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="relative py-16 md:py-20">
        <div className="max-w-[900px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
          >
            <div className="text-primary text-xs tracking-[0.35em] uppercase font-medium mb-4">
              Overview
            </div>
            <p className="text-foreground/85 text-lg md:text-xl leading-[1.8] font-light">
              {service.introduction}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key Offerings */}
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
              Key Offerings
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight">
              What's <span className="text-gradient-dual">Included</span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="grid sm:grid-cols-2 gap-5"
          >
            {service.offerings.map((item) => {
              const ItemIcon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  className="glass glass-hover p-6 md:p-7 rounded-2xl flex gap-5"
                >
                  <div className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/20">
                    <ItemIcon size={20} className="text-primary" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-foreground mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Benefits / Why Choose Us */}
      <section className="relative py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="max-w-2xl mb-14"
          >
            <div className="text-primary text-xs tracking-[0.35em] uppercase font-medium mb-4">
              Why Choose CA Samvad
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Built for <span className="text-gradient-dual">Trust & Results</span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="grid md:grid-cols-3 gap-5"
          >
            {service.benefits.map((b) => {
              const BIcon = b.icon;
              return (
                <motion.div
                  key={b.title}
                  variants={fadeUp}
                  className="relative p-7 rounded-2xl border border-border bg-card hover:border-primary/40 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-primary/10 mb-5">
                    <BIcon size={20} className="text-primary" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                    {b.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Process */}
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
              Our Process
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight">
              How We <span className="text-gradient-dual">Deliver</span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="grid md:grid-cols-3 gap-6"
          >
            {service.process.map((p) => (
              <motion.div
                key={p.step}
                variants={fadeUp}
                className="relative p-7 rounded-2xl border border-border bg-card"
              >
                <div className="font-serif text-5xl font-bold text-primary/30 mb-4">
                  {p.step}
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  {p.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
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
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/15 border border-primary/30 text-primary text-[11px] tracking-[0.3em] uppercase font-medium mb-6">
                <CheckCircle2 size={14} /> Get Started
              </div>
              <h3 className="font-serif text-3xl md:text-5xl font-bold text-foreground leading-tight mb-5">
                Ready to simplify your <span className="text-gradient-dual">{service.title.toLowerCase()}</span>?
              </h3>
              <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto mb-8">
                Book a free 15-minute consultation with our experts and get clarity on your next step.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button onClick={handleCta} className="btn-glow-gold inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-full">
                  <Calendar size={16} /> Book Consultation
                </button>
                <a
                  href="tel:+919138576821"
                  className="btn-ghost-line inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-full"
                >
                  <Phone size={16} /> Talk to an Expert
                </a>
                <a
                  href="https://wa.me/919138576821"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-full bg-[#25D366] text-white shadow-lg hover:brightness-110 transition-all"
                >
                  <MessageCircle size={16} /> WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Other Services — each card is a working link with a clear CTA */}
      <section className="relative pb-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="text-primary text-xs tracking-[0.35em] uppercase font-medium mb-4">
            Explore More
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-10">
            Other Services
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {otherServices.map((s) => {
              const SIcon = s.icon;
              return (
                <div
                  key={s.slug}
                  className="glass glass-hover p-6 rounded-2xl group flex flex-col"
                >
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-primary/10 mb-4">
                    <SIcon size={20} className="text-primary" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                    {s.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5 line-clamp-2">
                    {s.shortDesc}
                  </p>

                  {/* Conversion-focused bullets */}
                  <ul className="space-y-2 mb-6">
                    {["Fast process", "Expert guidance", "Full compliance support"].map((b) => (
                      <li key={b} className="flex items-center gap-2 text-xs text-foreground/80">
                        <CheckCircle2 size={13} className="text-primary shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-col gap-2">
                    <Link
                      to={`/services/${s.slug}`}
                      onClick={() => window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })}
                      className="btn-glow-gold inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-full"
                    >
                      <Calendar size={14} /> Book Consultation
                    </Link>
                    <Link
                      to={`/services/${s.slug}`}
                      onClick={() => window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })}
                      className="inline-flex items-center justify-center gap-1.5 text-primary text-xs tracking-[0.2em] uppercase font-medium hover:gap-2.5 transition-all"
                    >
                      View Details <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppWidget />
    </div>
  );
};

export default ServiceDetail;
