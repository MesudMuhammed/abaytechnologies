import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import { PortfolioCards } from "@/components/Portfolio";
import JoinClients from "@/components/JoinClients";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import { Link } from "react-router-dom";
import heroPortfolio from "@/assets/hero-portfolio.jpg?w=1024&format=webp";

import yehuannaImg from "@/assets/portfolio/yehuannalaw.webp";
import havanImg from "@/assets/portfolio/havan.webp";

const projects = [
  {
    name: "Yehuanna Law Office",
    industryModel: "Law Firm & Legal Services",
    features: "Practice areas (corporate, investment, real estate, disputes), attorney profile, consultation requests",
    image: yehuannaImg,
    url: "https://yehuannalaw.vercel.app/",
  },
  {
    name: "Havan Academy",
    industryModel: "Online Education Platform",
    features: "Freshman courses for Natural & Social Science, video lectures, study notes, student sign-up",
    image: havanImg,
    url: "https://havanacadamy.vercel.app/",
  },
];


const PortfolioPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Our Work — Websites Built by Abay Technologies"
        description="See real websites built by Abay Technologies in Ethiopia: Yehuanna Law Office and Havan Academy online education platform."
        path="/portfolio"
        keywords="Ethiopian web design standards, Addis Ababa website design, professional website features Ethiopia, branding quality Ethiopia"
      />
      <Navbar />
      <section className="relative pt-24 pb-16 overflow-hidden" style={{ background: "linear-gradient(180deg, hsl(185 45% 8%) 0%, hsl(185 40% 12%) 100%)" }}>
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="font-heading text-4xl md:text-5xl font-black mb-4 leading-tight">
              Our <span className="bg-primary text-primary-foreground px-2 inline-block">Work</span> —<br />Websites We<br />Designed &amp; Built.
            </h1>
            <p className="text-foreground/70 text-sm leading-relaxed mb-6">Every website below was designed and built by our team. Open them live and see the quality, speed and mobile experience you will get.</p>
            <a href="#works" className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">View our work</a>
          </div>
          <div className="flex justify-center">
            <img src={heroPortfolio} alt="Abay Technologies portfolio of websites" className="max-h-[350px] object-contain rounded-xl" />
          </div>
        </div>
      </section>

      <section className="py-12 bg-background" id="works">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="relative mb-10">
            <span className="inline-block font-heading font-bold text-lg md:text-xl pb-4 pl-1"><span className="text-primary mr-1.5">•</span>Website Design</span>
            <span aria-hidden="true" className="absolute left-14 bottom-0 w-0 h-0 border-x-[16px] border-x-transparent border-b-[14px] border-b-primary" />
            <div aria-hidden="true" className="h-[2px] w-full bg-primary/80" />
          </div>
          <div className="flex flex-col md:flex-row gap-6 md:items-center md:justify-between mb-14 md:px-6">
            <p className="text-foreground/75 text-sm md:text-base max-w-md leading-relaxed">Our portfolio shows websites we designed and built — fast, mobile-friendly and made to bring real customers to our clients.</p>
            <Link to="/contact" className="inline-block text-center bg-primary text-background font-bold px-10 py-3 rounded-full hover:opacity-90 transition whitespace-nowrap">Contact us now</Link>
          </div>
          <PortfolioCards items={projects} />
          <div className="text-center mt-12">
            <Link to="/contact" className="text-primary font-semibold hover:underline">Start your project with us →</Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-5 max-w-2xl mx-auto leading-tight">A Website Built for Your Business. Designed to Bring You Customers.</h2>
          <p className="text-foreground/70 text-sm md:text-base mb-8 max-w-xl mx-auto leading-relaxed">Just like the projects above, we’ll create a website shaped around your brand — with clear content, thoughtful design, and an easy way for customers to get in touch.</p>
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
