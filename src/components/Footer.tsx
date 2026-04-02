import { ArrowRight, Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-secondary border-t border-border">
      <div className="container mx-auto py-16">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">
              Wub<span className="text-primary">Sites</span>
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Professional web design, development, SEO and digital marketing services in Ethiopia. We help businesses thrive in the digital world.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Get a free consultation <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div>
            <h4 className="font-heading font-bold mb-4">Quick Links</h4>
            <div className="space-y-3">
              {["Home", "Services", "Portfolio", "Pricing", "Blog", "Careers"].map((link) => (
                <a key={link} href="#" className="block text-muted-foreground hover:text-foreground transition-colors text-sm">
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold mb-4">Contact Us</h4>
            <div className="space-y-4">
              <a href="mailto:info@wubsites.com" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors text-sm">
                <Mail className="w-4 h-4 text-primary" /> info@wubsites.com
              </a>
              <a href="tel:+251911000000" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors text-sm">
                <Phone className="w-4 h-4 text-primary" /> +251 911 000 000
              </a>
            </div>
            <div className="flex gap-2 mt-6">
              {["★★★★★ Google", "★★★★★ Sortlist"].map((badge) => (
                <span key={badge} className="bg-primary/10 text-primary text-xs px-3 py-1.5 rounded-full font-medium">
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground text-sm">
          © {new Date().getFullYear()} WubSites. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
