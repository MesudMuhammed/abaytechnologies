import { useEffect, useState } from "react";
import { Mail, Phone, Menu, X, ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

const serviceLinks = [
  { label: "Web Design & Development", href: "/services/web-design" },
  { label: "Branding & Logo Design", href: "/services/branding" },
  { label: "Copywriting", href: "/services/copywriting" },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "Website Management", href: "/services/website-management" },
  { label: "ERP System", href: "/services/erp" },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Close on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Lock body scroll when menu open
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between py-3 px-4">
          <Link
            to="/"
            aria-label="Mesud Technologies home"
            className="group inline-flex items-baseline gap-1 leading-none"
            style={{ fontFamily: "'Great Vibes', 'Pinyon Script', 'Dancing Script', cursive" }}
          >
            <span className="text-[1.9rem] sm:text-[2.15rem] bg-gradient-to-r from-primary via-orange-300 to-primary bg-clip-text text-transparent drop-shadow-[0_2px_10px_hsl(var(--primary)/0.45)] transition-all duration-500 group-hover:tracking-wide">
              Mesud
            </span>
            <span className="text-[1.4rem] sm:text-[1.55rem] italic text-foreground/85 tracking-wide">
              technologies
            </span>
            <span className="text-primary text-[1.6rem]">.</span>
          </Link>
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) =>
              link.label === "Services" ? (
                <div key={link.label} className="relative group">
                  <Link
                    to={link.href}
                    className={`text-sm font-medium transition-colors flex items-center gap-1 ${
                      location.pathname.startsWith("/services")
                        ? "text-primary"
                        : "text-foreground/80 hover:text-primary"
                    }`}
                  >
                    Services <ChevronDown className="w-3.5 h-3.5" />
                  </Link>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="bg-card border border-border rounded-xl shadow-2xl py-2 min-w-[260px]">
                      {serviceLinks.map((s) => (
                        <Link
                          key={s.href}
                          to={s.href}
                          className="block px-4 py-2.5 text-sm text-foreground/80 hover:text-primary hover:bg-primary/5 transition-colors"
                        >
                          {s.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`text-sm font-medium transition-colors ${
                    location.pathname === link.href
                      ? "text-primary"
                      : "text-foreground/80 hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              ),
            )}
          </div>
          <div className="hidden lg:flex items-center gap-4">
            <a href="mailto:mesud.muhammed.dev@gmail.com" className="flex items-center gap-1.5 text-sm text-foreground/80 hover:text-primary transition-colors">
              <Mail className="w-4 h-4" />
              <span className="hidden xl:inline">mesud.muhammed.dev@gmail.com</span>
            </a>
            <a href="tel:+251998900160" className="flex items-center gap-1.5 text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
              <Phone className="w-4 h-4" />
              <span>+251 99 890 0160</span>
            </a>
          </div>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="lg:hidden text-foreground relative z-[60] p-2 -mr-2"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={28} className="text-primary" /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay - mesudtechnologies.com style */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-0 z-50 bg-background overflow-y-auto"
          >
            {/* Header bar inside overlay (logo + close) */}
            <div className="flex items-center justify-between py-3 px-4 border-b border-border/40">
              <Link
                to="/"
                onClick={() => setOpen(false)}
                aria-label="Mesud Technologies home"
                className="inline-flex items-baseline gap-1 leading-none"
                style={{ fontFamily: "'Great Vibes', 'Pinyon Script', 'Dancing Script', cursive" }}
              >
                <span className="text-[1.9rem] bg-gradient-to-r from-primary via-orange-300 to-primary bg-clip-text text-transparent">
                  Mesud
                </span>
                <span className="text-[1.4rem] italic text-foreground/85">technologies</span>
                <span className="text-primary text-[1.6rem]">.</span>
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="p-2 -mr-2"
              >
                <X size={28} className="text-primary" />
              </button>
            </div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
              }}
              className="px-6 pt-6 pb-12 space-y-6"
            >
              {/* Nav links as orange pill buttons in 2-col grid */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 },
                }}
                className="grid grid-cols-2 gap-3"
              >
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    onClick={() => setOpen(false)}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-center py-3 rounded-full text-sm transition-colors shadow-md"
                  >
                    {link.label}
                  </Link>
                ))}
              </motion.div>

              {/* Free consultation row */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 },
                }}
                className="flex items-center justify-between gap-4 pt-2"
              >
                <p className="text-foreground font-heading font-bold text-lg leading-tight">
                  Get a valuable
                  <br />
                  <span className="text-primary">free consultation</span>
                </p>
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="shrink-0 w-28 h-28 rounded-full bg-gradient-to-b from-[hsl(195,60%,55%)] to-[hsl(195,60%,38%)] flex items-center justify-center text-white font-bold text-xs text-center shadow-lg active:scale-95 transition-transform"
                >
                  Get free
                  <br />
                  consultation
                </Link>
              </motion.div>

              {/* CTA card */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 },
                }}
                className="bg-secondary rounded-2xl p-6 mt-2"
              >
                <h3 className="font-heading font-bold text-2xl text-foreground leading-tight">
                  Ready to{" "}
                  <span className="text-primary underline underline-offset-4">get</span>
                  <br />
                  your digital
                  <br />
                  presence
                  <br />
                  elevated?
                </h3>
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="inline-block mt-5 bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 py-2.5 rounded-full text-sm transition-colors"
                >
                  Contact us now
                </Link>
              </motion.div>

              {/* Contact icons */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 },
                }}
                className="flex flex-col items-center justify-center gap-3 pt-2"
              >
                <a
                  href="tel:+251998900160"
                  className="flex items-center gap-2 text-base font-semibold text-foreground hover:text-primary transition-colors"
                >
                  <Phone className="w-5 h-5" /> +251 99 890 0160
                </a>
                <a
                  href="mailto:mesud.muhammed.dev@gmail.com"
                  className="flex items-center gap-2 text-sm text-foreground/80 hover:text-primary transition-colors break-all text-center"
                >
                  <Mail className="w-5 h-5" /> mesud.muhammed.dev@gmail.com
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
