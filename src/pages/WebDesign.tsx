import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

const WebDesign = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navbar />
    <Helmet>
      <title>Website Design & Development in Ethiopia | WubSites</title>
      <meta name="description" content="Custom website design and development services in Ethiopia. Responsive, fast, and SEO-friendly websites that grow your business. WubSites Addis Ababa." />
      <link rel="canonical" href="https://wubsite.lovable.app/services/web-design" />
    </Helmet>

    <section className="pt-28 pb-16 bg-gradient-to-br from-primary/20 to-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <span className="text-primary text-sm font-semibold uppercase tracking-wider">Web Design</span>
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black mt-3 mb-6 leading-tight">
          Website Design & Development
        </h1>
        <p className="text-foreground/60 text-lg max-w-2xl mb-8">
          Beautiful, functional websites built for performance. We design and develop custom websites that convert visitors into customers.
        </p>
        <Link to="/contact" className="inline-block bg-primary text-primary-foreground font-bold px-8 py-4 rounded-full hover:opacity-90 transition">
          Request a Quote
        </Link>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="font-heading text-3xl font-bold mb-10 text-center">Web Solutions</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Custom Websites", desc: "Tailor-made websites designed from scratch to perfectly match your brand and business needs.", icon: "💻" },
            { title: "E-Commerce", desc: "Online stores with secure payment processing, inventory management, and seamless checkout.", icon: "🛒" },
            { title: "Landing Pages", desc: "High-converting landing pages designed to capture leads and drive specific actions.", icon: "🚀" },
            { title: "Web Applications", desc: "Complex web applications with custom functionality, dashboards, and user management.", icon: "⚡" },
            { title: "Responsive Design", desc: "Websites that look and perform flawlessly on desktops, tablets, and mobile devices.", icon: "📱" },
            { title: "Website Redesign", desc: "Transform your outdated website into a modern, high-performing digital experience.", icon: "🔄" },
          ].map((s) => (
            <div key={s.title} className="bg-card rounded-2xl p-6 hover:shadow-lg transition">
              <span className="text-3xl mb-4 block">{s.icon}</span>
              <h3 className="font-heading font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-foreground/60 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <CTASection />
    <Footer />
  </div>
);

export default WebDesign;
