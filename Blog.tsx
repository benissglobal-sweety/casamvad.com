import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, Tag } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import featuredOffice from "@/assets/featured-office.jpg";
import featuredTeam from "@/assets/featured-team.jpg";
import featuredWork from "@/assets/featured-work.jpg";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};
const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

type Post = {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  slug: string;
};

const posts: Post[] = [
  {
    title: "Understanding GST Compliance in 2026: A Practical Guide",
    excerpt:
      "A clear walkthrough of GST registration thresholds, return filing timelines, and common pitfalls businesses should avoid this year.",
    category: "GST",
    date: "May 18, 2026",
    image: featuredOffice,
    slug: "gst-compliance-2026",
  },
  {
    title: "Income Tax Filing for Salaried Professionals — What's New",
    excerpt:
      "Key updates in the latest finance bill, deduction changes, and a checklist of documents to keep ready before filing your ITR.",
    category: "Income Tax",
    date: "May 02, 2026",
    image: featuredTeam,
    slug: "income-tax-salaried-2026",
  },
  {
    title: "Statutory Audit vs Internal Audit — Choosing the Right Fit",
    excerpt:
      "How the two audit types differ in scope, reporting, and outcomes, and how to decide what your business actually needs.",
    category: "Audit",
    date: "April 21, 2026",
    image: featuredWork,
    slug: "statutory-vs-internal-audit",
  },
  {
    title: "ROC Filings Demystified for Private Limited Companies",
    excerpt:
      "Annual returns, board resolutions, and director KYC — a concise compliance calendar for promoters and founders.",
    category: "Compliance",
    date: "April 08, 2026",
    image: featuredOffice,
    slug: "roc-filings-private-limited",
  },
  {
    title: "Building a Strong Financial Function in Early-Stage Startups",
    excerpt:
      "Why founders should invest in books, MIS, and controls from day one — and how the right CA partner accelerates fundraising.",
    category: "Advisory",
    date: "March 27, 2026",
    image: featuredTeam,
    slug: "startup-financial-function",
  },
  {
    title: "TDS Provisions Every Growing Business Should Know",
    excerpt:
      "From section 194Q to 194R — a practitioner's view on the TDS sections that most often catch SMEs off-guard.",
    category: "Tax",
    date: "March 12, 2026",
    image: featuredWork,
    slug: "tds-essentials-business",
  },
];

const Blog = () => {
  useEffect(() => {
    document.title = "Blog | CA Samvad — Tax, Audit & Compliance Insights";
    const meta = document.querySelector('meta[name="description"]');
    if (meta)
      meta.setAttribute(
        "content",
        "The CA Samvad blog — practical articles on tax, GST, audit, compliance, and financial advisory for Indian businesses."
      );
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 md:pt-40 pb-12 md:pb-16 overflow-hidden">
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
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full gold-chip text-[11px] tracking-[0.25em] uppercase font-medium mb-6"
            >
              Blog
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="font-serif text-4xl md:text-6xl font-bold text-foreground leading-tight mb-6 max-w-3xl"
            >
              Insights, updates &amp; <span className="text-gradient-dual">expert guidance</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl text-justify"
            >
              Practical articles from the CA Samvad team on tax, GST, audit, compliance, and the financial
              decisions that move businesses forward.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Posts grid */}
      <section className="relative py-12 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {posts.map((p) => (
              <motion.article
                key={p.slug}
                variants={fadeUp}
                className="group glass glass-hover rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 text-[11px] tracking-[0.18em] uppercase text-muted-foreground mb-4">
                    <span className="inline-flex items-center gap-1.5 text-primary">
                      <Tag size={11} /> {p.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={11} /> {p.date}
                    </span>
                  </div>
                  <h2 className="font-serif text-xl font-semibold text-foreground leading-snug mb-3 group-hover:text-primary transition-colors">
                    {p.title}
                  </h2>
                  <p className="text-muted-foreground text-sm leading-relaxed text-justify mb-5 flex-1">
                    {p.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary mt-auto">
                    Read article <ArrowRight size={12} />
                  </span>
                </div>
              </motion.article>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            className="mt-16 text-center"
          >
            <p className="text-muted-foreground text-sm mb-6">
              More articles publishing soon. Have a topic you'd like us to cover?
            </p>
            <Link
              to="/contact"
              className="btn-glow-gold inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-full"
            >
              Suggest a Topic <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
      <WhatsAppWidget />
    </div>
  );
};

export default Blog;
