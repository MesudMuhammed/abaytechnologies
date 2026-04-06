import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RatingBadges from "@/components/RatingBadges";
import HandleEverything from "@/components/HandleEverything";
import WhyUs from "@/components/WhyUs";
import CoreServices from "@/components/CoreServices";
import BuildTrust from "@/components/BuildTrust";
import PerformanceSection from "@/components/PerformanceSection";
import PrideSection from "@/components/PrideSection";
import Portfolio from "@/components/Portfolio";
import CTASection from "@/components/CTASection";
import JoinClients from "@/components/JoinClients";
import ClientLogos from "@/components/ClientLogos";
import ContactForm from "@/components/ContactForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <RatingBadges />
      <HandleEverything />
      <WhyUs />
      <CoreServices />
      <BuildTrust />
      <PerformanceSection />
      <PrideSection />
      <Portfolio />
      <CTASection />
      <JoinClients />
      <ClientLogos />
      <ContactForm />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Index;
