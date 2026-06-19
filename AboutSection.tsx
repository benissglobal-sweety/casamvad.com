import { motion } from "framer-motion";
import { useRef } from "react";
import aboutImg from "@/assets/about-office.jpg";

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1, ease: "easeOut" as const },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1, ease: "easeOut" as const },
  },
};

const statVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

const AboutSection = () => {
  return (
    <motion.section
      id="about"
      className="relative py-28 md:py-40 overflow-hidden"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="aurora-orb anim-drift-1 w-[500px] h-[500px] -top-32 -left-20"
          style={{ background: "radial-gradient(circle, hsl(43 80% 50% / 0.15), transparent 65%)" }}
        />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.div variants={fadeLeft} className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl glass p-2">
              <div className="w-full h-full overflow-hidden rounded-xl">
                <img src={aboutImg} alt="CA Samvad team" className="w-full h-full object-cover" loading="lazy" width={1280} height={960} />
              </div>
            </div>
            <motion.div
              className="absolute -bottom-4 -right-4 w-28 h-28 rounded-2xl border border-primary/30"
              style={{ background: "radial-gradient(circle, hsl(43 80% 55% / 0.15), transparent 70%)" }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            />
          </motion.div>

          <motion.div variants={fadeRight}>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full gold-chip text-[11px] tracking-[0.25em] uppercase font-medium mb-6">
              Who We Are
            </motion.div>

            <motion.h2 variants={fadeUp} className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-8 leading-tight">
              A Meaningful Dialogue with <span className="text-gradient-gold">Every Client</span>
            </motion.h2>

            <motion.p variants={fadeUp} className="text-muted-foreground text-base leading-[1.9] mb-6">
              <strong className="text-foreground">CA Samvad</strong>, operating as <strong className="text-foreground">Samvad &amp; Co. LLP</strong>,
              is a professionally managed Chartered Accountancy firm delivering comprehensive financial,
              taxation, and advisory services. Built on integrity, expertise, and client-centricity, our
              team of qualified CAs, CSs, and finance professionals is dedicated to reliable, result-oriented solutions.
            </motion.p>

            <motion.p variants={fadeUp} className="text-muted-foreground text-base leading-[1.9] mb-6">
              The name <em>Samvad</em> reflects our philosophy — a meaningful dialogue with clients to understand
              their unique needs and craft tailored strategies that align with their goals while ensuring compliance
              with evolving regulatory frameworks. We serve startups, SMEs, corporates, and individuals across India.
            </motion.p>

            <motion.p variants={fadeUp} className="text-muted-foreground text-base leading-[1.9] mb-10">
              From statutory and internal audits to GST, income tax advisory, company incorporation, secretarial
              services, and business consultancy — we combine technical expertise with practical insight to help
              clients make informed decisions and achieve sustainable growth.
            </motion.p>

            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
              {[
                { val: "10+", label: "Years of Experience" },
                { val: "500+", label: "Clients Served" },
                { val: "2,000+", label: "Filings Completed" },
                { val: "100%", label: "Compliance Rate" },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  className="glass rounded-xl p-4"
                  custom={i}
                  variants={statVariants}
                >
                  <p className="font-serif text-2xl text-gradient-gold font-bold">{s.val}</p>
                  <p className="text-muted-foreground text-xs mt-1">{s.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default AboutSection;
