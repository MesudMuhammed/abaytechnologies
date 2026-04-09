import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

const DigitalMarketing = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navbar />
    <Helmet>
      <title>Digital Marketing Services in Ethiopia | WubSites</title>
      <meta name="description" content="Results-driven digital marketing services in Ethiopia. Social media marketing, PPC, email marketing, and more. WubSites Addis Ababa." />
      <link rel="canonical" href="https://wubsite.lovable.app/services/digital-marketing" />
    </Helmet>

    <section className="pt-28 pb-16 bg-gradient-to-br from-primary/20 to-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <span className="text-primary text-sm font-semibold uppercase tracking-wider">Digital Marketing</span>
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black mt-3 mb-6 leading-tight">
          Digital Marketing That Delivers Results
        </h1>
        <p className="text-foreground/60 text-lg max-w-2xl mb-8">
          Grow your brand online with data-driven digital marketing strategies tailored for Ethiopian businesses. From social media to PPC, we've got you covered.
        </p>
        <Link to="/contact" className="inline-block bg-primary text-primary-foreground font-bold px-8 py-4 rounded-full hover:opacity-90 transition">
          Get Your Strategy
        </Link>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="font-heading text-3xl font-bold mb-10 text-center">Marketing Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Social Media Marketing", desc: "Strategic social media campaigns across Facebook, Instagram, TikTok, and LinkedIn.", icon: "📱" },
            { title: "Google Ads (PPC)", desc: "Pay-per-click campaigns that put your business at the top of search results instantly.", icon: "🎯" },
            { title: "Email Marketing", desc: "Targeted email campaigns that nurture leads, retain customers, and drive revenue.", icon: "📧" },
            { title: "Content Marketing", desc: "Valuable content that attracts, engages, and converts your ideal customers.", icon: "📝" },
            { title: "Analytics & Reporting", desc: "Data-driven insights and transparent reporting to track ROI and optimize campaigns.", icon: "📊" },
            { title: "Influencer Marketing", desc: "Connect with Ethiopian influencers to amplify your brand's reach and credibility.", icon: "⭐" },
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

export default DigitalMarketing;
