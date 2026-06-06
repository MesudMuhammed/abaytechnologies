import { Phone, Mail, MessageCircle, Linkedin, Facebook, Instagram, Twitter, Music2 } from "lucide-react";
import { Link } from "react-router-dom";
import footerPerson from "@/assets/footer-person.webp";

const Footer = () => {
  return (
    <footer className="bg-[hsl(195,30%,25%)] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
          {/* Branding Services */}
          <div>
            <h4 className="font-heading font-bold text-sm mb-4 underline underline-offset-4">Branding Services</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              {[
                { label: "Logo Design, Redesign", to: "/services/branding" },
                { label: "Brand Guidelines", to: "/services/branding" },
                { label: "Graphic Design", to: "/services/branding" },
                { label: "Advertisements", to: "/services/digital-marketing" },
              ].map((it) => (
                <li key={it.label}>
                  <Link to={it.to} className="hover:text-white transition-colors">• {it.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Website Services */}
          <div>
            <h4 className="font-heading font-bold text-sm mb-4 underline underline-offset-4">Website Services</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              {[
                { label: "Web Design, Redesign", to: "/services/web-design" },
                { label: "Web development", to: "/services/web-design" },
                { label: "Content creation", to: "/services/copywriting" },
                { label: "Website Management", to: "/services/website-management" },
              ].map((it) => (
                <li key={it.label}>
                  <Link to={it.to} className="hover:text-white transition-colors">• {it.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Marketing Services */}
          <div>
            <h4 className="font-heading font-bold text-sm mb-4 underline underline-offset-4">Marketing Services</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              {[
                { label: "Copywriting", to: "/services/copywriting" },
                { label: "Photo and Videography", to: "/services/branding" },
                { label: "Social Media Management", to: "/services/digital-marketing" },
                { label: "Campaign Management", to: "/services/digital-marketing" },
              ].map((it) => (
                <li key={it.label}>
                  <Link to={it.to} className="hover:text-white transition-colors">• {it.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Person image */}
          <div className="hidden md:flex justify-end">
            <img
              src={footerPerson}
              alt="WubSites designer"
              className="h-48 object-contain"
              loading="lazy"
            />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/20 mt-10 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <Link to="/" className="font-heading text-2xl font-bold">
              <span className="text-white">wub</span>
              <span className="text-amber-400">sites</span>
              <span className="text-primary">.</span>
            </Link>

            {/* Contact icons */}
            <div className="flex items-center gap-3">
              <a href="tel:+251911541204" className="w-9 h-9 rounded-full bg-[hsl(195,60%,45%)] flex items-center justify-center text-white hover:opacity-80 transition-colors">
                <Phone className="w-4 h-4" />
              </a>
              <a href="mailto:info@wubsites.com" className="w-9 h-9 rounded-full bg-[hsl(195,60%,45%)] flex items-center justify-center text-white hover:opacity-80 transition-colors">
                <Mail className="w-4 h-4" />
              </a>
              <a href="https://wa.me/251911541204" className="w-9 h-9 rounded-full bg-[hsl(195,60%,45%)] flex items-center justify-center text-white hover:opacity-80 transition-colors">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {[
                { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
                { name: "Pinterest", icon: () => <span className="text-xs font-bold">P</span>, href: "https://pinterest.com" },
                { name: "TikTok", icon: Music2, href: "https://tiktok.com" },
                { name: "Facebook", icon: Facebook, href: "https://facebook.com" },
                { name: "Instagram", icon: Instagram, href: "https://instagram.com" },
                { name: "X", icon: Twitter, href: "https://x.com" },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    title={social.name}
                    aria-label={social.name}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>


          <p className="text-center text-white/40 text-xs mt-6">
            © {new Date().getFullYear()} WubSites. All rights reserved.
          </p>
        </div>
      </div>

      {/* Chat bubble */}
      <a
        href="https://wa.me/251911541204"
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-[hsl(195,60%,50%)] flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform z-50"
        title="Chat with us"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </footer>
  );
};

export default Footer;
