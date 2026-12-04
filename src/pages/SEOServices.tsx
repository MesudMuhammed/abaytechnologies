import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

const SEOServices = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navbar />
    <Helmet>
      <title>Professional SEO Services in Ethiopia | Abay Technologies</title>
      <meta name="description" content="Boost your online visibility with Abay Technologies' professional SEO services in Ethiopia. Local SEO, technical SEO, content optimization, and link building for Ethiopian businesses." />
      <link rel="canonical" href="https://abaytechnologies.vercel.app/services/seo" />
    </Helmet>

    {/* Hero */}
    <section className="pt-28 pb-16 bg-gradient-to-br from-primary/20 to-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <span className="text-primary text-sm font-semibold uppercase tracking-wider">Search Engine Optimization</span>
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black mt-3 mb-6 leading-tight">
          Professional SEO Services in Ethiopia
        </h1>
        <p className="text-foreground/60 text-lg max-w-2xl mb-8">
          Dominate search results and drive organic traffic to your business. Our data-driven SEO strategies are tailored specifically for the Ethiopian market.
        </p>
        <Link to="/contact" className="inline-block bg-primary text-primary-foreground font-bold px-8 py-4 rounded-full hover:opacity-90 transition">
          Get a Free SEO Audit
        </Link>
      </div>
    </section>

    {/* Services */}
    <section className="py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="font-heading text-3xl font-bold mb-10 text-center">Our SEO Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Local SEO", desc: "Optimize your Google Business Profile and local citations to attract nearby customers in Addis Ababa and across Ethiopia.", icon: "📍" },
            { title: "Technical SEO", desc: "Site speed optimization, mobile responsiveness, crawlability, and structured data implementation.", icon: "⚙️" },
            { title: "On-Page SEO", desc: "Keyword research, meta tag optimization, content structuring, and internal linking strategies.", icon: "📝" },
            { title: "Off-Page SEO", desc: "Quality link building, brand mentions, and authority building to boost domain authority.", icon: "🔗" },
            { title: "Content Strategy", desc: "SEO-driven content planning and creation that attracts, engages, and converts your target audience.", icon: "📊" },
            { title: "SEO Audits", desc: "Comprehensive website audits identifying issues and opportunities for ranking improvements.", icon: "🔍" },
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

    {/* Process */}
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="font-heading text-3xl font-bold mb-10 text-center">Our SEO Process</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {["Audit & Research", "Strategy Development", "Implementation", "Monitor & Optimize"].map((step, i) => (
            <div key={step} className="text-center">
              <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl mx-auto mb-4">{i + 1}</div>
              <h3 className="font-heading font-bold">{step}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>

    <CTASection />
    <Footer />
  </div>
);

export default SEOServices;
