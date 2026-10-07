import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import JoinClients from "@/components/JoinClients";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import { Link } from "react-router-dom";
import heroPortfolio from "@/assets/hero-portfolio.jpg?w=1024&format=webp";
import ambassadorImg from "@/assets/portfolio/ambassador.webp";
import admassImg from "@/assets/portfolio/admass.webp";
import alnajahImg from "@/assets/portfolio/alnajah.webp";
import engdaImg from "@/assets/portfolio/engda.webp";
import hermafriqImg from "@/assets/portfolio/hermafriq.webp";
import southgateImg from "@/assets/portfolio/southgate.jpg?w=800&format=webp";

const projects = [
  {
    name: "Ambassador Mall",
    industryModel: "Retail & Commercial Mall",
    features: "Interactive store directory, high-speed mobile navigation, WhatsApp customer flow",
    image: ambassadorImg,
    url: "https://ambassadormall.com.et/",
  },
  {
    name: "Admass Travel",
    industryModel: "Travel & Tour Booking",
    features: "Tour package showcase, inquiry-driven layout, fast image galleries",
    image: admassImg,
    url: "https://admasstravel.com/",
  },
  {
    name: "Alnajah Trading",
    industryModel: "Import & Trading Company",
    features: "Custom brand presentation, product catalog, clean information architecture",
    image: alnajahImg,
    url: "https://al-najahtrading.com/",
  },
  {
    name: "Engda Coffee",
    industryModel: "Coffee Export Brand",
    features: "Product storytelling, export inquiry flow, elegant brand identity",
    image: engdaImg,
    url: "https://engdacoffee.com/",
  },
  {
    name: "Hermafriq FZE",
    industryModel: "International Business Brand",
    features: "Multi-market presentation, responsive layouts, direct lead capture",
    image: hermafriqImg,
    url: "https://hermafriq.com/",
  },
  {
    name: "Southgate Hotel Apartment",
    industryModel: "Hotel & Hospitality",
    features: "Room showcase, booking-ready structure, direct call and WhatsApp actions",
    image: southgateImg,
    url: "https://southgatehotelapartment.com/",
  },
];

const categories = ["Website Design", "Brand Identity", "Digital Marketing", "ERP Solutions"];

const PortfolioPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Design Standards & Showcase — What We Build For Your Brand | Abay Technologies"
        description="Explore the calibre of design, speed, and customer-converting architecture Abay Technologies engineers for Ethiopian businesses — the standard your website is built to."
        path="/portfolio"
        keywords="Ethiopian web design standards, Addis Ababa website design, professional website features Ethiopia, branding quality Ethiopia"
      />
      <Navbar />
      <section className="relative pt-24 pb-16 overflow-hidden" style={{ background: "linear-gradient(180deg, hsl(185 45% 8%) 0%, hsl(185 40% 12%) 100%)" }}>
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="font-heading text-4xl md:text-5xl font-black mb-4 leading-tight">
              Design <span className="bg-primary text-primary-foreground px-2 inline-block">Standards</span> &amp;<br />Showcase — What We<br />Build For Your Brand.
            </h1>
            <p className="text-foreground/70 text-sm leading-relaxed mb-6">Explore the calibre of design, speed, and customer-converting architecture we engineer for your business. Each showcase below is an industry model — the exact level of quality your website is built to.</p>
            <a href="#works" className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">View our standards</a>
          </div>
          <div className="flex justify-center">
            <img src={heroPortfolio} alt="Abay Technologies design standards — professional website benchmarks" className="max-h-[350px] object-contain rounded-xl" />
          </div>
        </div>
      </section>

      <section className="py-12 bg-background" id="works">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-8 mb-8">
            {categories.map((cat) => (
              <span key={cat} className="font-heading font-bold text-sm md:text-base"><span className="text-primary mr-1">•</span> {cat}</span>
            ))}
          </div>
          <div className="flex flex-col md:flex-row gap-4 items-start mb-12">
            <p className="text-foreground/70 text-sm max-w-md">These showcases are live industry models — reference websites demonstrating the design, speed, and conversion architecture we build into every project we deliver.</p>
            <Link to="/contact" className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition whitespace-nowrap">Build a website like this</Link>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div key={project.name} className="bg-primary/10 rounded-2xl p-6 flex flex-col sm:flex-row gap-4 items-start">
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="block w-full sm:w-48 flex-shrink-0">
                  <img src={project.image} alt={`${project.industryModel} design standard — ${project.name}`} loading="lazy" className="w-full h-40 object-cover rounded-xl" />
                </a>
                <div>
                  <p className="text-sm"><span className="font-bold">Industry model:</span> {project.industryModel} <span className="text-foreground/40">({project.name})</span></p>
                  <p className="text-sm mt-1"><span className="font-bold">Features built in:</span> {project.features}</p>
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-block text-primary text-xs font-semibold mt-3 hover:underline">Get a website to this standard →</a>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/contact" className="text-primary font-semibold hover:underline">Get a website to this standard →</Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-5 max-w-2xl mx-auto leading-tight">A Website Built for Your Business. Designed to Bring You Customers.</h2>
          <p className="text-foreground/70 text-sm md:text-base mb-8 max-w-xl mx-auto leading-relaxed">Inspired by the standards above, we’ll create a website shaped around your brand — with clear content, thoughtful design, and an easy way for customers to get in touch.</p>
          <Button asChild size="lg">
            <Link to="/contact">Let’s discuss your website <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>

      <JoinClients />
      <Footer />
    </div>
  );
};

export default PortfolioPage;
