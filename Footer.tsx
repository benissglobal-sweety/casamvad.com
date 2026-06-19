import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/ca-samvad-logo.png";

const navItems: { label: string; to: string }[] = [
  { label: "Who We Are", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

const serviceItems: { label: string; to: string }[] = [
  { label: "Income Tax Filing", to: "/services/income-tax" },
  { label: "GST Registration", to: "/services/gst-registration" },
  { label: "Audit & Assurance", to: "/services/audit-assurance" },
  { label: "Company Incorporation", to: "/services/company-incorporation" },
];

const Footer = () => {
  return (
    <footer className="relative border-t border-border pt-10 md:pt-12 pb-20 md:pb-12 bg-background overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-60 dark:opacity-50"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, hsl(217 100% 50% / 0.10), transparent 70%)",
        }}
        aria-hidden
      />
      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 md:gap-8 mb-8">
          <div>
            <Link to="/" className="inline-block" aria-label="CA Samvad — Home">
              <img src={logo} alt="CA Samvad logo" className="h-20 md:h-24 w-auto object-contain" width={280} height={96} />
            </Link>
            <p className="text-muted-foreground text-sm md:text-xs leading-relaxed mt-5 max-w-[18rem]">
              Chartered Accountants & Advisors. Trusted financial partners across India.
            </p>
            <div className="divider-gold mt-6 w-16" />
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] font-semibold mb-5 text-foreground">
              Navigate
            </p>
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="nav-link-premium block w-full text-left text-sm md:text-xs text-muted-foreground py-2 md:py-1.5 min-h-[40px] md:min-h-0 flex items-center"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] font-semibold mb-5 text-foreground">
              Services
            </p>
            <ul className="flex flex-col gap-1">
              {serviceItems.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="nav-link-premium block w-full text-left text-sm md:text-xs text-muted-foreground py-2 md:py-1.5 min-h-[40px] md:min-h-0 flex items-center"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] font-semibold mb-5 text-foreground">
              Contact
            </p>
            <ul className="flex flex-col gap-2 text-sm md:text-xs text-muted-foreground">
              <li>
                <a
                  href="tel:+919138576821"
                  className="contact-item flex items-center gap-3 py-2 md:py-1 min-h-[40px] md:min-h-0"
                >
                  <Phone size={14} className="contact-icon shrink-0" />
                  <span>+91-9138576821</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919138576821"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item flex items-center gap-3 py-2 md:py-1 min-h-[40px] md:min-h-0"
                >
                  <MessageCircle size={14} className="contact-icon shrink-0" />
                  <span>WhatsApp Chat</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:infoggn@casamvad.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item flex items-center gap-3 py-2 md:py-1 min-h-[40px] md:min-h-0 break-all"
                >
                  <Mail size={14} className="contact-icon shrink-0" />
                  <span>infoggn@casamvad.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=78+F%2FF+Basant+Nagar+Vasant+Vihar+New+Delhi+110057"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item flex items-start gap-3 py-2 md:py-1"
                >
                  <MapPin size={14} className="contact-icon mt-1 shrink-0" />
                  <span className="leading-relaxed">
                    78 F/F, Basant Nagar, Vasant Vihar, New Delhi — 110057
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider-gold opacity-60" />

        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left text-xs text-muted-foreground md:pr-24">
          <div className="flex flex-col gap-1">
            <span>© {new Date().getFullYear()} CA Samvad. All rights reserved.</span>
            <span className="text-[11px] tracking-wide text-muted-foreground/80">
              Crafted &amp; Maintained by{" "}
              <a
                href="https://www.linkedin.com/in/sahilrathi-srt/"
                target="_blank"
                rel="noopener noreferrer"
                title="Website Designer & Developer"
                className="font-medium text-foreground/80 hover:text-primary transition-colors duration-300 border-b border-transparent hover:border-primary/60"
              >
                Sahil Rathi
              </a>
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 items-center">
            <Link to="/terms" className="nav-link-premium inline-block py-1">
              Terms & Conditions
            </Link>
            <Link to="/privacy" className="nav-link-premium inline-block py-1">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
