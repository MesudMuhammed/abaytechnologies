import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClientLogos from "@/components/ClientLogos";
import JoinClients from "@/components/JoinClients";
import CTASection from "@/components/CTASection";
import SEO from "@/components/SEO";
import { Link } from "react-router-dom";
import heroPortfolio from "@/assets/hero-portfolio.jpg";
import ambassadorImg from "@/assets/portfolio/ambassador.webp";
import admassImg from "@/assets/portfolio/admass.webp";
import alnajahImg from "@/assets/portfolio/alnajah.webp";
import engdaImg from "@/assets/portfolio/engda.webp";
import hermafriqImg from "@/assets/portfolio/hermafriq.webp";
import southgateImg from "@/assets/portfolio/southgate.jpg";

const projects = [
  { client: "Ambassador Mall", deliverables: "Web design, web development, Digital Marketing", image: ambassadorImg, url: "https://ambassadormall.com.et/" },
  { client: "Admass Travel", deliverables: "Web design, web development", image: admassImg, url: "https://admasstravel.com/" },
  { client: "Alnajah Trading", deliverables: "Brand identity design, web copywriting, web design, web development", image: alnajahImg, url: "https://al-najahtrading.com/" },
  { client: "Engda Coffee", deliverables: "Web copywriting, web design, web development", image: engdaImg, url: "https://engdacoffee.com/" },
  { client: "Hermafriq FZE", deliverables: "Web copywriting, design, web development, Digital Marketing", image: hermafriqImg, url: "https://hermafriq.com/" },
  { client: "Southgate Hotel Apartment", deliverables: "Web design, web development, Digital Marketing", image: southgateImg, url: "https://southgatehotelapartment.com/" },
];

const categories = ["Website Design", "Brand Identity", "Digital Marketing", "ERP Solutions"];

const PortfolioPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Portfolio — Ethiopian Web Design & Branding Projects | Mesud Technologies"
        description="Explore Mesud Technologies' portfolio of websites, brand identities, and digital marketing projects delivered for Ethiopian businesses across sectors."
        path="/portfolio"
        keywords="Ethiopian web design portfolio, Addis Ababa web projects, branding portfolio Ethiopia"
      />
      <Navbar />
      <section className="relative pt-24 pb-16 overflow-hidden" style={{ background: "linear-gradient(180deg, hsl(185 45% 8%) 0%, hsl(185 40% 12%) 100%)" }}>
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="font-heading text-4xl md:text-5xl font-black mb-4 leading-tight">
              Recent <span className="bg-primary text-primary-foreground px-2 inline-block">Projects</span><br />Delivered by<br />Mesud Technologies.
            </h1>
            <p className="text-foreground/70 text-sm leading-relaxed mb-6">We're proud to showcase a selection of our most innovative and impactful projects, highlighting our commitment to user-centered design, technical excellence, and results-driven solutions.</p>
            <a href="#works" className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">View our works</a>
          </div>
          <div className="flex justify-center">
            <img src={heroPortfolio} alt="Mesud Technologies portfolio — recent Ethiopian web design projects" className="max-h-[350px] object-contain rounded-xl" />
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
            <p className="text-foreground/70 text-sm max-w-md">Our portfolio is a testament to our passion for creating digital experiences that not only look great but also deliver measurable results for our clients.</p>
            <Link to="/contact" className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition whitespace-nowrap">Contact us now</Link>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div key={project.client} className="bg-primary/10 rounded-2xl p-6 flex flex-col sm:flex-row gap-4 items-start">
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="block w-full sm:w-48 flex-shrink-0">
                  <img src={project.image} alt={project.client} loading="lazy" className="w-full h-40 object-cover rounded-xl" />
                </a>
                <div>
                  <p className="text-sm"><span className="font-bold">Client:</span> {project.client}</p>
                  <p className="text-sm mt-1"><span className="font-bold">Deliverables:</span> {project.deliverables}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/contact" className="text-primary font-semibold hover:underline">Request our full profile</Link>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ background: "hsl(185 40% 10%)" }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl font-bold mb-4">Your Project Can Be on This List</h2>
          <p className="text-foreground/70 text-sm mb-6 max-w-xl mx-auto">For over 10 years, we've crafted hundreds of responsive websites globally, and currently manage content for over 80 satisfied clients in Ethiopia only.</p>
          <Link to="/contact" className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">Contact us</Link>
        </div>
      </section>

      <ClientLogos />

      <CTASection />
      <JoinClients />
      <Footer />
    </div>
  );
};

export default PortfolioPage;
