import { useState } from "react";
import { Mail, Phone, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "#blog" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <a href="#" className="font-heading text-xl font-bold text-primary">
          wubsites<span className="text-primary">.</span>
        </a>
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-foreground/80 hover:text-primary transition-colors text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="hidden lg:flex items-center gap-3">
          <a href="mailto:info@wubsites.com" className="text-foreground/70 hover:text-primary transition-colors">
            <Mail className="w-5 h-5" />
          </a>
          <a href="tel:+251911000000" className="text-foreground/70 hover:text-primary transition-colors">
            <Phone className="w-5 h-5" />
          </a>
          <button onClick={() => setOpen(!open)} className="text-foreground/70 hover:text-primary ml-1">
            <Menu className="w-5 h-5" />
          </button>
        </div>
        <button className="lg:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-background border-t border-border px-6 pb-6 space-y-4 pt-4">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="block text-foreground/80 hover:text-primary text-sm" onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
