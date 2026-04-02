import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RatingBadges from "@/components/RatingBadges";
import HandleEverything from "@/components/HandleEverything";
import CoreServices from "@/components/CoreServices";
import WhyUs from "@/components/WhyUs";
import TeamSection from "@/components/TeamSection";
import BuildTrust from "@/components/BuildTrust";
import Portfolio from "@/components/Portfolio";
import CTASection from "@/components/CTASection";
import JoinClients from "@/components/JoinClients";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <RatingBadges />
      <HandleEverything />
      <CoreServices />
      <WhyUs />
      <TeamSection />
      <BuildTrust />
      <Portfolio />
      <CTASection />
      <JoinClients />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Index;
