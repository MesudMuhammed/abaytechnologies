import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

const BrandDesign = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navbar />
    <Helmet>
      <title>Logo & Brand Design Services in Ethiopia | WubSites</title>
      <meta name="description" content="Professional logo design and brand identity services in Ethiopia. Create a memorable brand that stands out. WubSites Addis Ababa." />
      <link rel="canonical" href="https://wubsite.lovable.app/services/branding" />
    </Helmet>

    <section className="pt-28 pb-16 bg-gradient-to-br from-primary/20 to-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <span className="text-primary text-sm font-semibold uppercase tracking-wider">Branding</span>
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black mt-3 mb-6 leading-tight">
          Logo & Brand Design
        </h1>
        <p className="text-foreground/60 text-lg max-w-2xl mb-8">
          Build a brand identity that captures your essence and leaves a lasting impression. From logo design to complete brand guidelines.
        </p>
        <Link to="/contact" className="inline-block bg-primary text-primary-foreground font-bold px-8 py-4 rounded-full hover:opacity-90 transition">
          Start Your Brand
        </Link>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="font-heading text-3xl font-bold mb-10 text-center">Branding Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Logo Design", desc: "Unique, memorable logos that represent your business and connect with your audience.", icon: "🎨" },
            { title: "Logo Redesign", desc: "Refresh your existing logo to better reflect your evolving brand while preserving recognition.", icon: "✏️" },
            { title: "Brand Guidelines", desc: "Comprehensive style guides ensuring consistent brand presentation across all touchpoints.", icon: "📖" },
            { title: "Business Cards", desc: "Professional business card designs that make a strong first impression.", icon: "💼" },
            { title: "Brand Strategy", desc: "Strategic brand positioning, messaging, and visual direction that aligns with your goals.", icon: "🎯" },
            { title: "Visual Identity", desc: "Complete visual systems including typography, color palettes, patterns, and imagery styles.", icon: "🖼️" },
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

export default BrandDesign;
