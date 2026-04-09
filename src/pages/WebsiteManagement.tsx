import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

const WebsiteManagement = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navbar />
    <Helmet>
      <title>Website Management Services in Ethiopia | WubSites</title>
      <meta name="description" content="Professional website management and maintenance services in Ethiopia. Security updates, content management, performance monitoring. WubSites Addis Ababa." />
      <link rel="canonical" href="https://wubsite.lovable.app/services/website-management" />
    </Helmet>

    <section className="pt-28 pb-16 bg-gradient-to-br from-primary/20 to-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <span className="text-primary text-sm font-semibold uppercase tracking-wider">Website Management</span>
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black mt-3 mb-6 leading-tight">
          Website Management & Maintenance
        </h1>
        <p className="text-foreground/60 text-lg max-w-2xl mb-8">
          Keep your website secure, fast, and up-to-date. Our management services ensure your site runs flawlessly so you can focus on your business.
        </p>
        <Link to="/contact" className="inline-block bg-primary text-primary-foreground font-bold px-8 py-4 rounded-full hover:opacity-90 transition">
          Get a Management Plan
        </Link>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="font-heading text-3xl font-bold mb-10 text-center">Management Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Security Updates", desc: "Regular security patches, SSL monitoring, and vulnerability scanning to protect your site.", icon: "🔒" },
            { title: "Content Updates", desc: "Quick turnaround on content changes, image updates, and page modifications.", icon: "📝" },
            { title: "Performance Monitoring", desc: "24/7 uptime monitoring, speed optimization, and performance reporting.", icon: "📈" },
            { title: "Backup & Recovery", desc: "Automated daily backups with quick disaster recovery to prevent data loss.", icon: "💾" },
            { title: "Technical Support", desc: "Dedicated support team for troubleshooting, bug fixes, and technical questions.", icon: "🛠️" },
            { title: "Analytics Reports", desc: "Monthly traffic and performance reports with actionable insights.", icon: "📊" },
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

export default WebsiteManagement;
