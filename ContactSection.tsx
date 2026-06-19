import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Loader2, MessageCircle } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const contactInfo = [
  { icon: Phone, label: "+91-9138576821", href: "tel:+919138576821" },
  { icon: MessageCircle, label: "WhatsApp Chat", href: "https://wa.me/919138576821", external: true },
  { icon: Mail, label: "infoggn@casamvad.com", href: "mailto:infoggn@casamvad.com" },
  { icon: MapPin, label: "78 F/F, Basant Nagar, Vasant Vihar, New Delhi — 110057" },
  { icon: Clock, label: "Mon – Sat, 10:00 AM – 7:00 PM" },
];

const leftVariants: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
};
const rightVariants: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.2, ease: "easeOut" } },
};
const contactItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.3 + i * 0.1 } }),
};
const formFieldVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08 } }),
};

const SERVICES = [
  "Income Tax Filing",
  "GST Registration & Filing",
  "Audit & Assurance",
  "Company Incorporation",
  "Compliance & Regulatory",
  "Financial Advisory",
] as const;

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  email: z.string().trim().email("Please enter a valid email").max(255),
  service: z.string().min(1, "Please select a service"),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

const ContactSection = () => {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const formData = new FormData(e.currentTarget);
    const raw = {
      name: String(formData.get("name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      email: String(formData.get("email") ?? ""),
      service: String(formData.get("service") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      const first = parsed.error.errors[0];
      toast.error(first?.message ?? "Please check the form");
      return;
    }

    setSubmitting(true);
    try {
      const id = crypto.randomUUID();
      const phone = parsed.data.phone || null;
      const message = parsed.data.message || null;
      const { error: insertError } = await supabase
        .from("contact_submissions")
        .insert([{ id, name: parsed.data.name, email: parsed.data.email, service: parsed.data.service, phone, message }]);

      if (insertError) throw insertError;

      // Fire-and-forget acknowledgement email to the visitor + notification to firm
      await Promise.allSettled([
        supabase.functions.invoke("send-transactional-email", {
          body: {
            templateName: "contact-confirmation",
            recipientEmail: parsed.data.email,
            idempotencyKey: `contact-confirm-${id}`,
            templateData: { name: parsed.data.name },
          },
        }),
        supabase.functions.invoke("send-transactional-email", {
          body: {
            templateName: "contact-internal-notification",
            recipientEmail: "infoggn@casamvad.com",
            idempotencyKey: `contact-notify-${id}`,
            templateData: parsed.data,
          },
        }),
      ]);

      setSubmitted(true);
      toast.success("Enquiry sent — we'll contact you within 24 hours.");
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setSubmitted(false), 4000);
    } catch (err) {
      console.error("Contact submission failed", err);
      toast.error("Couldn't send your enquiry. Please try again or call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="aurora-orb anim-drift-1 w-[500px] h-[500px] -top-20 -right-20"
          style={{ background: "radial-gradient(circle, hsl(217 100% 50% / 0.18), transparent 65%)" }}
        />
        <div
          className="aurora-orb anim-drift-2 w-[460px] h-[460px] -bottom-20 -left-20"
          style={{ background: "radial-gradient(circle, hsl(43 80% 50% / 0.15), transparent 65%)" }}
        />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          <motion.div
            variants={leftVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full gold-chip text-[11px] tracking-[0.25em] uppercase font-medium mb-6">
              Get In Touch
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground leading-tight mb-6">
              Let's Discuss Your <span className="text-gradient-gold">Needs</span>
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed mb-10">
              Ready to take control of your financial compliance? Reach out and our team
              will respond within 24 hours.
            </p>

            <div className="space-y-4">
              {contactInfo.map((c, i) => (
                <motion.div
                  key={c.label}
                  className="flex items-start gap-4 glass rounded-xl p-4"
                  custom={i}
                  variants={contactItemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/10 border border-border shrink-0">
                    <c.icon size={16} className="text-primary" />
                  </div>
                  {c.href ? (
                    <a
                      href={c.href}
                      {...(("external" in c && c.external) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="text-muted-foreground text-sm leading-relaxed pt-2 hover:text-primary transition-colors"
                    >
                      {c.label}
                    </a>
                  ) : (
                    <p className="text-muted-foreground text-sm leading-relaxed pt-2">{c.label}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.form
            variants={rightVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            onSubmit={handleSubmit}
            className="glass rounded-3xl p-8 md:p-10 space-y-5"
            noValidate
          >
            <motion.div custom={0} variants={formFieldVariants} className="grid grid-cols-2 gap-5">
              <input name="name" type="text" placeholder="Full Name" required maxLength={100}
                className="w-full bg-background/40 border border-border px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:bg-background/60 transition-all rounded-lg" />
              <input name="phone" type="tel" placeholder="Phone Number" maxLength={20}
                className="w-full bg-background/40 border border-border px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:bg-background/60 transition-all rounded-lg" />
            </motion.div>
            <motion.div custom={1} variants={formFieldVariants}>
              <input name="email" type="email" placeholder="Email Address" required maxLength={255}
                className="w-full bg-background/40 border border-border px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:bg-background/60 transition-all rounded-lg" />
            </motion.div>
            <motion.div custom={2} variants={formFieldVariants}>
              <select name="service" required defaultValue=""
                className="w-full bg-background/40 border border-border px-4 py-3.5 text-sm text-foreground focus:outline-none focus:border-primary/60 focus:bg-background/60 transition-all rounded-lg">
                <option value="" disabled>Service Required</option>
                {SERVICES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </motion.div>
            <motion.div custom={3} variants={formFieldVariants}>
              <textarea name="message" placeholder="Your Message" rows={5} maxLength={2000}
                className="w-full bg-background/40 border border-border px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:bg-background/60 transition-all resize-none rounded-lg" />
            </motion.div>
            <motion.div custom={4} variants={formFieldVariants}>
              <motion.button
                type="submit"
                disabled={submitting}
                className="w-full btn-glow-gold py-4 text-sm font-semibold rounded-full inline-flex items-center justify-center gap-2 disabled:opacity-70"
                whileTap={{ scale: 0.98 }}
              >
                {submitting && <Loader2 size={16} className="animate-spin" />}
                {submitting ? "Sending…" : submitted ? "Enquiry Sent ✓" : "Send Enquiry"}
              </motion.button>
              <p className="text-[11px] text-muted-foreground text-center mt-3">
                We'll respond within 24 hours.
              </p>
            </motion.div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
