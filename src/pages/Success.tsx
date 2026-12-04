import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

const successStories = [
  { client: "Ayat Real Estate", result: "200% increase in online leads within 3 months", service: "Web Design + SEO" },
  { client: "Haile Hotels & Resorts", result: "Complete brand overhaul driving 150% more bookings", service: "Branding + Web Design" },
  { client: "Gofer Coffee", result: "Built e-commerce platform generating 500+ monthly orders", service: "E-Commerce + Marketing" },
  { client: "Universal Medical College", result: "45% increase in student enrollment applications", service: "Web Design + SEO" },
  { client: "Lighthouse Real Estate", result: "Top 3 Google ranking for key property search terms", service: "SEO + Content" },
  { client: "Hedasse Grand Mall", result: "Social media following grew from 2K to 50K in 6 months", service: "Digital Marketing" },
  { client: "South Gate Hotel", result: "Direct bookings increased by 180% after website launch", service: "Web Design + SEO" },
  { client: "Danke Tour & Travel", result: "International visibility with 300% organic traffic growth", service: "SEO + Content Marketing" },
];

const Success = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navbar />
    <Helmet>
      <title>Our Success Stories | Abay Technologies Ethiopia</title>
      <meta name="description" content="See how Abay Technologies has helped Ethiopian businesses achieve remarkable results through web design, SEO, and digital marketing." />
      <link rel="canonical" href="https://abaytechnologies.vercel.app/success" />
    </Helmet>

    <section className="pt-28 pb-16 bg-gradient-to-br from-primary/20 to-background">
      <div className="container mx-auto px-4 max-w-5xl text-center">
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black mb-6">Our Success Stories</h1>
        <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
          Real results for real businesses. See how we've helped companies across Ethiopia transform their digital presence.
        </p>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-8">
          {successStories.map((story) => (
            <div key={story.client} className="bg-card rounded-2xl p-8 hover:shadow-lg transition">
              <span className="text-primary text-xs font-semibold uppercase tracking-wider">{story.service}</span>
              <h3 className="font-heading font-bold text-xl mt-2 mb-3">{story.client}</h3>
              <p className="text-foreground/60">{story.result}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <h2 className="font-heading text-3xl font-bold mb-6">Ready to Be Our Next Success Story?</h2>
        <p className="text-foreground/60 mb-8">Join the growing list of Ethiopian businesses that trust Abay Technologies for their digital transformation.</p>
        <Link to="/project-request" className="inline-block bg-primary text-primary-foreground font-bold px-8 py-4 rounded-full hover:opacity-90 transition">
          Start Your Project
        </Link>
      </div>
    </section>

    <CTASection />
    <Footer />
  </div>
);

export default Success;
