import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import CaseStudies from "@/components/CaseStudies";
import Reviews from "@/components/Reviews";
import Clients from "@/components/Clients";
import WhyUs from "@/components/WhyUs";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <CaseStudies />
      <Reviews />
      <Clients />
      <WhyUs />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Index;
