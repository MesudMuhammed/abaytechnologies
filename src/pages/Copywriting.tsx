import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

const Copywriting = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navbar />
    <Helmet>
      <title>Website Copywriting Services | WubSites Ethiopia</title>
      <meta name="description" content="Professional website copywriting services in Ethiopia. Compelling, SEO-optimized content that converts visitors into customers. WubSites Addis Ababa." />
      <link rel="canonical" href="https://wubsite.lovable.app/services/copywriting" />
    </Helmet>

    <section className="pt-28 pb-16 bg-gradient-to-br from-primary/20 to-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <span className="text-primary text-sm font-semibold uppercase tracking-wider">Copywriting</span>
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black mt-3 mb-6 leading-tight">
          Website Copywriting That Converts
        </h1>
        <p className="text-foreground/60 text-lg max-w-2xl mb-8">
          Words that sell. Our professional copywriters craft compelling, SEO-optimized content that resonates with your audience and drives action.
        </p>
        <Link to="/contact" className="inline-block bg-primary text-primary-foreground font-bold px-8 py-4 rounded-full hover:opacity-90 transition">
          Get Started
        </Link>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="font-heading text-3xl font-bold mb-10 text-center">What We Write</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Website Copy", desc: "Homepage, about, services, and landing page copy that captures your brand voice and converts visitors.", icon: "🌐" },
            { title: "Blog Articles", desc: "SEO-driven blog posts that establish authority, drive traffic, and engage your target audience.", icon: "📰" },
            { title: "Product Descriptions", desc: "Compelling product and service descriptions that highlight benefits and drive purchases.", icon: "🏷️" },
            { title: "Email Campaigns", desc: "Persuasive email sequences that nurture leads and keep your audience engaged.", icon: "📧" },
            { title: "Social Media", desc: "Scroll-stopping social media content that builds community and drives engagement.", icon: "📱" },
            { title: "Ad Copy", desc: "High-converting ad copy for Google Ads, Facebook, and other advertising platforms.", icon: "📢" },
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

export default Copywriting;
