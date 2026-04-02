import { Mail, Phone, ArrowRight, Star } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-background border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-heading text-xl font-bold text-primary mb-4">
              wubsites<span className="text-primary">.</span>
            </h3>
            <p className="text-foreground/60 text-sm leading-relaxed mb-6">
              Professional web design, development, SEO and digital marketing services in Ethiopia. We help businesses thrive in the digital world.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-sm text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Get a free consultation <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div>
            <h4 className="font-heading font-bold text-sm mb-4">Quick Links</h4>
            <div className="space-y-2">
              {["Home", "Services", "Portfolio", "Pricing", "Blog", "Careers", "Contact"].map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`} className="block text-foreground/50 hover:text-foreground text-sm transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-sm mb-4">Contact Us</h4>
            <div className="space-y-3 mb-6">
              <a href="mailto:info@wubsites.com" className="flex items-center gap-2 text-foreground/50 hover:text-foreground text-sm transition-colors">
                <Mail className="w-4 h-4 text-primary" /> info@wubsites.com
              </a>
              <a href="tel:+251911000000" className="flex items-center gap-2 text-foreground/50 hover:text-foreground text-sm transition-colors">
                <Phone className="w-4 h-4 text-primary" /> +251 911 000 000
              </a>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Google", "DesignRush", "Tech Behemoths", "Sortlist"].map((name) => (
                <div key={name} className="flex items-center gap-1 bg-card border border-border rounded px-3 py-1.5">
                  <span className="text-foreground/60 text-xs font-medium">{name}</span>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-2.5 h-2.5 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-foreground/40 text-xs">
          © {new Date().getFullYear()} WubSites. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
