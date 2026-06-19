import { motion, type Variants } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const ServicesSection = () => {
  return (
    <section id="services" className="relative py-28 md:py-40 overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="aurora-orb anim-drift-1 w-[500px] h-[500px] -top-32 right-0"
          style={{ background: "radial-gradient(circle, hsl(217 100% 50% / 0.18), transparent 65%)" }}
        />
        <div
          className="aurora-orb anim-drift-2 w-[420px] h-[420px] bottom-0 -left-32"
          style={{ background: "radial-gradient(circle, hsl(43 80% 50% / 0.16), transparent 65%)" }}
        />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-2xl mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full blue-chip text-[11px] tracking-[0.25em] uppercase font-medium mb-6">
            What We Do
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground leading-tight mb-6">
            Comprehensive <span className="text-gradient-dual">Financial Services</span>
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            At CA Samvad (Samvad &amp; Co. LLP), we deliver a comprehensive range of professional services
            to support businesses, entrepreneurs, and individuals in managing their financial and regulatory
            responsibilities with confidence — practical, reliable, and tailored to each client's unique needs.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <motion.div key={s.slug} variants={cardVariants} whileHover={{ y: -4 }}>
                <Link
                  to={`/services/${s.slug}`}
                  className="glass glass-hover relative p-8 md:p-10 group cursor-pointer text-left rounded-2xl overflow-hidden block h-full"
                >
                  {/* Top accent line on hover */}
                  <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-br from-primary/20 to-accent/10 border border-white/10 group-hover:from-primary/30 group-hover:to-accent/20 transition-colors">
                    <Icon size={22} className="text-primary" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.shortDesc}</p>
                  <div className="flex items-center gap-2 mt-6 text-primary text-xs tracking-[0.2em] uppercase font-medium opacity-70 group-hover:opacity-100 transition-opacity">
                    <span>Read More</span>
                    <ArrowRight size={14} strokeWidth={1.75} className="transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
