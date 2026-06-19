import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Linkedin, Briefcase, Award } from "lucide-react";
import sajjanImg from "@/assets/team/sajjan-beniwal-portrait.jpg";
import vijaypalImg from "@/assets/team/vijaypal.jpg";
import amitKumarImg from "@/assets/team/amit-kumar.jpg";
import manishaImg from "@/assets/team/manisha.jpg";
import avatar1 from "@/assets/team/avatar-1.jpg";
import angadKadianImg from "@/assets/team/angad-kadian.jpg";
import subodhImg from "@/assets/team/subodh-kumar-jain.jpg";
import avatar2 from "@/assets/team/avatar-2.jpg";
import avatar3 from "@/assets/team/avatar-3.jpg";
import priyankaImg from "@/assets/team/priyanka.jpg";
import avatar4 from "@/assets/team/avatar-4.jpg";
import avatar5 from "@/assets/team/avatar-5.jpg";
import mohitKhungharImg from "@/assets/team/mohit-khunghar.jpg";
import avatar6 from "@/assets/team/avatar-6.jpg";
import sushmaDahiyaImg from "@/assets/team/sushma-dahiya.jpg";

type Partner = {
  name: string;
  role: string;
  prefix: string;
  image?: string;
  linkedin?: string;
  experience: string;
  specialization: string;
  bio: string;
};

const partners: Partner[] = [
  {
    name: "Vijaypal",
    role: "Partner",
    prefix: "CA",
    image: vijaypalImg,
    linkedin: "https://www.linkedin.com/in/vijaypalyadav",
    experience: "12+ years",
    specialization: "Direct Taxation",
    bio: "Expert in corporate tax planning, international taxation, and complex assessment representation.",
  },
  {
    name: "Amit Kumar",
    role: "Partner",
    prefix: "CA",
    image: amitKumarImg,
    experience: "10+ years",
    specialization: "GST & Indirect Tax",
    bio: "Specialises in GST compliance, refunds, and indirect tax litigation for manufacturing & service sectors.",
  },
  {
    name: "Amit Goyal",
    role: "Partner",
    prefix: "CA",
    image: avatar1,
    experience: "11+ years",
    specialization: "Corporate Advisory",
    bio: "Advises growth-stage companies on structuring, due diligence, and financial controls.",
  },
  {
    name: "Manisha",
    role: "Partner",
    prefix: "CA",
    image: manishaImg,
    linkedin: "https://www.linkedin.com/in/ca-manisha-singh-815765203",
    experience: "9+ years",
    specialization: "Statutory Audit",
    bio: "Heads statutory and internal audit verticals with a focus on risk and process assurance.",
  },
  {
    name: "Subodh Kumar Jain",
    role: "Partner",
    prefix: "CA",
    image: subodhImg,
    linkedin: "https://www.linkedin.com/in/ca-subodh-kumar-jain-6a54083b",
    experience: "13+ years",
    specialization: "Income Tax & Litigation",
    bio: "Represents clients before tax tribunals and handles complex income tax assessments.",
  },
  {
    name: "Priyanka",
    role: "Associate",
    prefix: "CA",
    image: priyankaImg,
    experience: "6+ years",
    specialization: "Compliance & ROC",
    bio: "Manages corporate compliance, ROC filings, and secretarial advisory for growing businesses.",
  },
  {
    name: "Angad Kadian",
    role: "Company Secretary",
    prefix: "CS",
    image: angadKadianImg,
    experience: "8+ years",
    specialization: "Corporate Law",
    bio: "Drives secretarial compliance, board governance, and corporate restructuring engagements.",
  },
  {
    name: "Sushma Dahiya",
    role: "Company Secretary",
    prefix: "CS",
    image: sushmaDahiyaImg,
    experience: "7+ years",
    specialization: "Secretarial Audit",
    bio: "Leads secretarial audits and ensures compliance with Companies Act and SEBI regulations.",
  },
  {
    name: "Mohit Khunghar",
    role: "Senior Accountant",
    prefix: "",
    image: mohitKhungharImg,
    experience: "8+ years",
    specialization: "Bookkeeping & MIS",
    bio: "Oversees client books, MIS reporting, and finalisation of accounts across multiple verticals.",
  },
];

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.92 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const PartnersSection = () => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <section id="partners" className="relative py-28 md:py-40 overflow-hidden scroll-mt-24">
      {/* Ambient lighting */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="aurora-orb anim-drift-2 w-[520px] h-[520px] top-1/4 -right-32"
          style={{ background: "radial-gradient(circle, hsl(217 100% 50% / 0.18), transparent 65%)" }}
        />
        <div
          className="aurora-orb anim-drift-1 w-[420px] h-[420px] bottom-10 -left-20"
          style={{ background: "radial-gradient(circle, hsl(43 80% 45% / 0.14), transparent 65%)" }}
        />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-2xl mb-16 md:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full blue-chip text-[11px] tracking-[0.25em] uppercase font-medium mb-6">
            Our Team
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground leading-tight mb-4">
            <span className="text-gradient-dual">Leadership</span> & Expertise
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            A team of seasoned Chartered Accountants, Company Secretaries, and finance professionals
            committed to delivering excellence at every engagement.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {partners.map((p, i) => {
            const displayName = p.prefix ? `${p.prefix} ${p.name}` : p.name;
            const initials = p.name
              .split(" ")
              .map((n) => n[0])
              .slice(0, 2)
              .join("");
            const isActive = activeIdx === i;

            return (
              <motion.article
                key={i}
                variants={cardVariants}
                onHoverStart={() => setActiveIdx(i)}
                onHoverEnd={() => setActiveIdx((cur) => (cur === i ? null : cur))}
                onClick={() => setActiveIdx(isActive ? null : i)}
                whileHover={{ scale: 1.04, y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="group relative glass rounded-2xl overflow-hidden cursor-pointer transition-shadow duration-500 hover:shadow-[0_30px_80px_-25px_hsl(240_30%_0%/0.85),0_0_50px_-10px_hsl(43_80%_55%/0.3),0_0_50px_-10px_hsl(217_100%_65%/0.25)] hover:border-[hsl(43_70%_55%/0.45)]"
              >
                {/* Gradient overlay on card */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(135deg, hsl(217 100% 65% / 0.08) 0%, transparent 40%, hsl(43 80% 55% / 0.10) 100%)",
                  }}
                  aria-hidden
                />

                {/* Image / Monogram */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={`Portrait of ${displayName}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[hsl(217_100%_25%/0.25)] via-[hsl(240_6%_8%)] to-[hsl(43_70%_30%/0.20)] transition-transform duration-700 group-hover:scale-110">
                      <span className="font-serif text-6xl md:text-7xl text-gradient-dual font-bold">
                        {initials}
                      </span>
                    </div>
                  )}

                  {/* Strong dark gradient overlay — always present, intensifies on hover for text legibility in both themes */}
                  <div
                    className="absolute inset-0 pointer-events-none transition-opacity duration-500"
                    style={{
                      background:
                        "linear-gradient(to top, hsl(240 30% 3% / 0.92) 0%, hsl(240 30% 3% / 0.55) 45%, hsl(240 30% 3% / 0.15) 75%, transparent 100%)",
                    }}
                    aria-hidden
                  />

                  {/* Hover-revealed details — forced white text + text-shadow for legibility on any image / theme */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="absolute inset-x-0 bottom-0 p-5 z-10"
                        style={{ textShadow: "0 1px 8px hsl(240 30% 3% / 0.85)" }}
                      >
                        <p className="text-[13px] leading-relaxed text-white/95 mb-3 line-clamp-3">
                          {p.bio}
                        </p>
                        <div className="space-y-1.5 text-[11px]">
                          <div className="flex items-center gap-2">
                            <Award size={12} className="text-[hsl(43_90%_65%)] shrink-0" strokeWidth={2} />
                            <span className="text-white/90">{p.experience} experience</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Briefcase size={12} className="text-[hsl(217_100%_70%)] shrink-0" strokeWidth={2} />
                            <span className="text-white/90">{p.specialization}</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Name block (always visible) */}
                <div className="relative p-5 pt-4">
                  <h3 className="font-serif text-lg font-semibold text-foreground leading-tight tracking-tight">
                    {displayName}
                  </h3>
                  <p className="text-muted-foreground text-xs mt-1 tracking-wide uppercase letter">
                    {p.role}
                  </p>

                  {/* Animated divider */}
                  <div className="mt-3 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent relative overflow-hidden">
                    <div className="absolute inset-y-0 left-0 w-0 group-hover:w-full bg-gradient-to-r from-[hsl(217_100%_65%)] via-[hsl(43_80%_55%)] to-transparent transition-all duration-700 ease-out" />
                  </div>

                  {/* LinkedIn */}
                  <div className="mt-3 flex items-center justify-between min-h-[20px]">
                    <span className="text-[10px] tracking-[0.18em] uppercase text-muted-foreground/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      View profile
                    </span>
                    {p.linkedin ? (
                      <a
                        href={p.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${displayName} on LinkedIn`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-white/10 text-muted-foreground hover:text-accent hover:border-[hsl(217_100%_65%/0.6)] hover:bg-[hsl(217_100%_65%/0.1)] hover:scale-110 transition-all duration-300"
                      >
                        <Linkedin size={12} strokeWidth={2} />
                      </a>
                    ) : (
                      <span className="w-7 h-7" aria-hidden />
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default PartnersSection;
