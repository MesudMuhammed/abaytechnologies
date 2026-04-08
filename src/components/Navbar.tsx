import { useState } from "react";
import { Mail, Phone, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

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

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <Link to="/" className="font-heading text-xl font-bold text-primary">
          wubsites<span className="text-primary">.</span>
        </Link>
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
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
          ))}
        </div>
        <div className="hidden lg:flex items-center gap-3">
          <a href="mailto:info@wubsites.com" className="text-foreground/70 hover:text-primary transition-colors">
            <Mail className="w-5 h-5" />
          </a>
          <a href="tel:+251911541204" className="text-foreground/70 hover:text-primary transition-colors">
            <Phone className="w-5 h-5" />
          </a>
          <button onClick={() => setOpen(!open)} className="text-foreground/70 hover:text-primary ml-1">
            <Menu className="w-5 h-5" />
          </button>
        </div>
        <button className="lg:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={28} className="text-amber-400" /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile menu - matching wubsites.com style */}
      {open && (
        <div className="lg:hidden fixed inset-0 top-0 z-50 bg-[hsl(195,40%,12%)] overflow-y-auto">
          {/* Close button */}
          <div className="flex justify-end p-4">
            <button onClick={() => setOpen(false)}>
              <X size={28} className="text-amber-400" />
            </button>
          </div>

          <div className="px-6 pb-8 space-y-6">
            {/* Nav links as orange buttons in grid */}
            <div className="grid grid-cols-2 gap-3">
              {navLinks.filter(l => l.label !== "Careers" && l.label !== "Contact").map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="bg-amber-500 hover:bg-amber-400 text-white font-bold text-center py-3 rounded-full text-sm transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Single row for remaining links */}
            <div className="grid grid-cols-2 gap-3">
              {navLinks.filter(l => l.label === "Careers" || l.label === "Contact").map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="bg-amber-500 hover:bg-amber-400 text-white font-bold text-center py-3 rounded-full text-sm transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Free consultation */}
            <div className="flex items-center justify-between mt-4">
              <p className="text-white font-heading font-bold text-lg leading-tight">
                Get a valuable<br />
                <span className="text-amber-400">free consultation</span>
              </p>
              <a
                href="/contact"
                className="w-28 h-28 rounded-full bg-gradient-to-b from-[hsl(195,60%,60%)] to-[hsl(195,60%,40%)] flex items-center justify-center text-white font-bold text-sm text-center shadow-lg hover:scale-105 transition-transform"
                onClick={() => setOpen(false)}
              >
                Get free<br />consultation
              </a>
            </div>

            {/* CTA Section */}
            <div className="bg-[hsl(195,35%,18%)] rounded-2xl p-6 mt-4 relative overflow-hidden">
              <h3 className="font-heading font-bold text-xl text-white leading-tight">
                Ready to <span className="text-amber-400 underline">get</span><br />
                your digital<br />
                presence<br />
                elevated?
              </h3>
              <Link
                to="/contact"
                className="inline-block mt-4 bg-amber-500 hover:bg-amber-400 text-white font-bold px-6 py-2.5 rounded-full text-sm transition-colors"
                onClick={() => setOpen(false)}
              >
                Contact us now
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
