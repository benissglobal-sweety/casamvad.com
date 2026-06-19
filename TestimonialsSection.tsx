import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const testimonials = [
  { name: "Sahil Rathi", role: "Founder, Retail Co.", quote: "CA Samvad has been instrumental in managing our tax compliance. Their precision and professionalism give us complete confidence in our financial reporting." },
  { name: "Priyanka", role: "Director, Trading LLP", quote: "From company incorporation to ongoing GST filing, their team handled everything seamlessly. Truly a one-stop solution for all financial needs." },
  { name: "Sweety Rajain", role: "CFO, Tech Startup", quote: "Their audit team brings an exceptional level of detail and insight. We've trusted CA Samvad for over three years and they continue to exceed expectations." },
  { name: "Lalit Rathee", role: "Managing Partner", quote: "Professional, responsive, and incredibly thorough. CA Samvad's advisory services have been crucial to our business growth and compliance strategy." },
];

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const slideVariants: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -60 : 60, transition: { duration: 0.4, ease: "easeIn" } }),
};

const TestimonialsSection = () => {
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);

  const paginate = useCallback((delta: number) => {
    setState(([i]) => {
      const next = (i + delta + testimonials.length) % testimonials.length;
      return [next, delta];
    });
  }, []);

  useEffect(() => {
    const t = window.setInterval(() => paginate(1), 6500);
    return () => window.clearInterval(t);
  }, [paginate]);

  const current = testimonials[index];

  return (
    <section className="relative py-28 md:py-40 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="aurora-orb anim-drift-1 w-[520px] h-[520px] -top-32 left-1/4"
          style={{ background: "radial-gradient(circle, hsl(217 100% 50% / 0.18), transparent 65%)" }}
        />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-2xl mx-auto text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full blue-chip text-[11px] tracking-[0.25em] uppercase font-medium mb-6">
            Testimonials
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground leading-tight">
            Trusted by <span className="text-gradient-dual">Industry Leaders</span>
          </h2>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <div className="glass rounded-3xl p-10 md:p-14 min-h-[300px] md:min-h-[280px] relative overflow-hidden">
            <Quote size={48} className="absolute top-6 left-6 text-primary/15" />

            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={index}
                custom={dir}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="relative"
              >
                <div className="flex items-center gap-1 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className="text-primary fill-primary" />
                  ))}
                </div>

                <p className="text-foreground/90 text-lg md:text-xl leading-[1.7] font-light italic mb-8">
                  "{current.quote}"
                </p>

                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-serif text-base font-semibold text-primary-foreground"
                    style={{ background: "var(--gradient-dual)" }}
                  >
                    {current.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-foreground text-sm font-semibold">{current.name}</p>
                    <p className="text-muted-foreground text-xs">{current.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={() => paginate(-1)}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full glass glass-hover flex items-center justify-center text-foreground"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setState([i, i > index ? 1 : -1])}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === index ? "w-8 bg-primary" : "w-1.5 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => paginate(1)}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full glass glass-hover flex items-center justify-center text-foreground"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
