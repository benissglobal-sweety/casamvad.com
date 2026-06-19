import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "@/components/ThemeToggle";
import logo from "@/assets/ca-samvad-logo.png";

interface MegaMenuItem {
  label: string;
  to: string;
  description?: string;
}

interface NavItem {
  label: string;
  to: string;
  megaMenu?: {
    columns: { title?: string; items: MegaMenuItem[] }[];
    highlight?: { title: string; description: string; to: string };
  };
}

const navItems: NavItem[] = [
  {
    label: "Who We Are",
    to: "/about",
    megaMenu: {
      columns: [
        {
          title: "Our Firm",
          items: [
            { label: "About CA Samvad", to: "/about", description: "Our mission, story, and values" },
            { label: "Leadership & Team", to: "/#partners", description: "Meet our experienced partners" },
            { label: "Our Approach", to: "/about#approach", description: "How we work with clients" },
          ],
        },
      ],
      highlight: {
        title: "Trusted by 500+ Clients",
        description: "CA Samvad has been delivering excellence in chartered accountancy services across India.",
        to: "/about",
      },
    },
  },
  {
    label: "Services",
    to: "/services",
    megaMenu: {
      columns: [
        {
          title: "Tax & Compliance",
          items: [
            { label: "Income Tax Filing", to: "/services/income-tax", description: "Personal & corporate tax solutions" },
            { label: "GST Registration", to: "/services/gst-registration", description: "Registration, filing & advisory" },
            { label: "Compliance & Advisory", to: "/services/compliance", description: "Stay ahead of regulations" },
          ],
        },
        {
          title: "Business Services",
          items: [
            { label: "Audit & Assurance", to: "/services/audit-assurance", description: "Comprehensive audit solutions" },
            { label: "Company Incorporation", to: "/services/company-incorporation", description: "End-to-end registration" },
            { label: "Financial Advisory", to: "/services/financial-advisory", description: "Strategic guidance for growth" },
          ],
        },
      ],
      highlight: {
        title: "End-to-End Solutions",
        description: "From compliance to strategic advisory — we cover every aspect of your financial journey.",
        to: "/services",
      },
    },
  },
  {
    label: "Insights",
    to: "/blog",
    megaMenu: {
      columns: [
        {
          title: "Knowledge Hub",
          items: [
            { label: "Blog", to: "/blog", description: "Articles, guides & thought leadership" },
            { label: "Tax Updates", to: "/insights", description: "Latest regulatory changes" },
          ],
        },
      ],
      highlight: {
        title: "Stay Informed",
        description: "Get the latest updates on tax regulations, compliance requirements, and financial insights.",
        to: "/blog",
      },
    },
  },
  {
    label: "Contact",
    to: "/contact",
    megaMenu: {
      columns: [
        {
          title: "Get in Touch",
          items: [
            { label: "Contact Us", to: "/contact", description: "Reach out to our team" },
            { label: "Book Consultation", to: "/contact", description: "Schedule a free consultation" },
          ],
        },
      ],
      highlight: {
        title: "Ready to Get Started?",
        description: "Connect with our experts for personalized financial solutions tailored to your needs.",
        to: "/contact",
      },
    },
  },
];

const Navbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setMobileExpanded(null);
    setActiveMenu(null);
  }, [location.pathname]);

  const handleMouseEnter = useCallback((label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(label);
  }, []);

  const handleMouseLeave = useCallback(() => {
    timeoutRef.current = setTimeout(() => setActiveMenu(null), 150);
  }, []);

  const isActiveRoute = (to: string) => {
    const path = to.split("#")[0];
    if (path === "/") return location.pathname === "/";
    return location.pathname === path || location.pathname.startsWith(path + "/");
  };

  const closeAll = () => {
    setActiveMenu(null);
    setMobileOpen(false);
    setMobileExpanded(null);
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-white/10 shadow-elev"
          : "bg-background/60 backdrop-blur-md border-b border-white/5"
      }`}
    >
      {/* Main Nav Bar */}
      <div className="max-w-[1400px] mx-auto flex items-center justify-between h-[80px] md:h-[92px] px-6 lg:px-10">
        <Link to="/" onClick={closeAll} className="group flex items-center" aria-label="CA Samvad — Home">
          <img
            src={logo}
            alt="CA Samvad logo"
            className="h-14 md:h-16 lg:h-[64px] w-auto object-contain"
            width={240}
            height={72}
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center h-full">
          {navItems.map((item) => {
            const active = isActiveRoute(item.to);
            return (
              <div
                key={item.label}
                className="relative h-full flex items-center"
                onMouseEnter={() => handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  to={item.to}
                  onClick={closeAll}
                  data-active={active || activeMenu === item.label}
                  className={`nav-link-premium flex items-center gap-1.5 px-4 h-full text-[13px] font-medium tracking-wide transition-colors duration-200 ${
                    activeMenu === item.label || active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                  {item.megaMenu && (
                    <ChevronDown
                      size={11}
                      strokeWidth={2.5}
                      className={`transition-transform duration-300 ${
                        activeMenu === item.label ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </Link>
              </div>
            );
          })}

          <div className="flex items-center gap-3 ml-6 pl-6 border-l border-border/60">
            <Link
              to="/contact"
              onClick={closeAll}
              className="btn-glow-gold px-5 py-2 text-[11px] font-semibold tracking-[0.15em] rounded-full"
            >
              GET STARTED
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button onClick={() => setMobileOpen(!mobileOpen)} className="text-foreground p-1">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu Dropdown */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="hidden lg:block absolute top-full left-0 right-0 bg-background/85 backdrop-blur-2xl border-b border-white/10 shadow-elev"
            onMouseEnter={() => {
              if (timeoutRef.current) clearTimeout(timeoutRef.current);
            }}
            onMouseLeave={handleMouseLeave}
          >
            {navItems
              .filter((item) => item.label === activeMenu && item.megaMenu)
              .map((item) => (
                <div key={item.label} className="max-w-[1400px] mx-auto px-6 lg:px-12 py-10">
                  <div className="grid grid-cols-12 gap-8">
                    <div
                      className={`${
                        item.megaMenu!.highlight ? "col-span-8" : "col-span-12"
                      } grid ${
                        item.megaMenu!.columns.length > 1 ? "grid-cols-2" : "grid-cols-1"
                      } gap-10`}
                    >
                      {item.megaMenu!.columns.map((col, ci) => (
                        <div key={ci}>
                          {col.title && (
                            <h4 className="text-[11px] font-semibold tracking-[0.2em] text-primary mb-6 uppercase">
                              {col.title}
                            </h4>
                          )}
                          <div className="space-y-1">
                            {col.items.map((menuItem) => (
                              <Link
                                key={menuItem.label}
                                to={menuItem.to}
                                onClick={closeAll}
                                className="group w-full text-left p-3 -mx-3 rounded-lg transition-colors duration-200 hover:bg-white/5 block"
                              >
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-200">
                                    {menuItem.label}
                                  </span>
                                  <ChevronRight
                                    size={12}
                                    className="text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                                  />
                                </div>
                                {menuItem.description && (
                                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                    {menuItem.description}
                                  </p>
                                )}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {item.megaMenu!.highlight && (
                      <div className="col-span-4 border-l border-white/10 pl-8 flex flex-col justify-center">
                        <div className="glass p-6 rounded-xl">
                          <h5 className="text-sm font-serif font-semibold text-foreground mb-3">
                            {item.megaMenu!.highlight.title}
                          </h5>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {item.megaMenu!.highlight.description}
                          </p>
                          <Link
                            to={item.megaMenu!.highlight.to}
                            onClick={closeAll}
                            className="mt-4 text-xs text-primary font-medium flex items-center gap-1 hover:gap-2 transition-all duration-200"
                          >
                            Learn more <ChevronRight size={12} />
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-background/95 backdrop-blur-2xl border-b border-white/10 overflow-hidden"
          >
            <div className="py-4">
              {navItems.map((item) => {
                const active = isActiveRoute(item.to);
                return (
                  <div key={item.label} className="border-b border-border/50 last:border-0">
                    <div className="flex items-center justify-between w-full px-6">
                      <Link
                        to={item.to}
                        onClick={closeAll}
                        className={`flex-1 py-4 text-sm ${active ? "text-primary" : "text-foreground"}`}
                      >
                        {item.label}
                      </Link>
                      {item.megaMenu && (
                        <button
                          onClick={() =>
                            setMobileExpanded(mobileExpanded === item.label ? null : item.label)
                          }
                          className="py-4 pl-4"
                          aria-label={`Toggle ${item.label} submenu`}
                        >
                          <ChevronDown
                            size={14}
                            className={`text-muted-foreground transition-transform duration-300 ${
                              mobileExpanded === item.label ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    <AnimatePresence>
                      {item.megaMenu && mobileExpanded === item.label && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden bg-white/5"
                        >
                          {item.megaMenu.columns.map((col, ci) => (
                            <div key={ci}>
                              {col.title && (
                                <p className="text-[10px] font-semibold tracking-[0.2em] text-primary uppercase px-8 pt-4 pb-2">
                                  {col.title}
                                </p>
                              )}
                              {col.items.map((menuItem) => (
                                <Link
                                  key={menuItem.label}
                                  to={menuItem.to}
                                  onClick={closeAll}
                                  className="block w-full text-left px-10 py-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                                >
                                  {menuItem.label}
                                </Link>
                              ))}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="px-6 pt-4 pb-2">
                <Link
                  to="/contact"
                  onClick={closeAll}
                  className="w-full btn-glow-gold py-3 text-sm font-semibold tracking-wider rounded-full inline-block text-center"
                >
                  GET STARTED
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
