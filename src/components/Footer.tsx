import { Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Branding Services */}
          <div>
            <h4 className="font-heading font-bold text-sm mb-4">Branding Services</h4>
            <ul className="space-y-2 text-foreground/50 text-sm">
              <li>• Logo Design, Redesign</li>
              <li>• Brand Guidelines</li>
              <li>• Graphic Design</li>
              <li>• Advertisements</li>
            </ul>
          </div>

          {/* Website Services */}
          <div>
            <h4 className="font-heading font-bold text-sm mb-4">Website Services</h4>
            <ul className="space-y-2 text-foreground/50 text-sm">
              <li>• Web Design, Redesign</li>
              <li>• Web development</li>
              <li>• Content creation</li>
              <li>• Website Management</li>
            </ul>
          </div>

          {/* Marketing Services */}
          <div>
            <h4 className="font-heading font-bold text-sm mb-4">Marketing Services</h4>
            <ul className="space-y-2 text-foreground/50 text-sm">
              <li>• Copywriting</li>
              <li>• Photo and Videography</li>
              <li>• Social Media Management</li>
              <li>• Campaign Management</li>
            </ul>
          </div>

          {/* Image placeholder */}
          <div className="bg-card border border-border rounded-xl overflow-hidden h-48 flex items-center justify-center">
            <span className="text-foreground/30 text-xs font-heading">Designer Photo</span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <a href="#" className="font-heading text-2xl font-bold text-primary">
              wubsites<span className="text-primary">.</span>
            </a>

            {/* Social icons */}
            <div className="flex items-center gap-4">
              <a href="tel:+251911000000" className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center text-foreground/50 hover:text-primary transition-colors">
                <Phone className="w-3.5 h-3.5" />
              </a>
              <a href="mailto:info@wubsites.com" className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center text-foreground/50 hover:text-primary transition-colors">
                <Mail className="w-3.5 h-3.5" />
              </a>
              {["LinkedIn", "Pinterest", "TikTok", "Facebook", "Instagram", "X"].map((name) => (
                <a
                  key={name}
                  href="#"
                  className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center text-foreground/50 hover:text-primary transition-colors"
                  title={name}
                >
                  <span className="text-xs font-bold">{name.charAt(0)}</span>
                </a>
              ))}
            </div>
          </div>

          <p className="text-center text-foreground/30 text-xs mt-8">
            © {new Date().getFullYear()} WubSites. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
