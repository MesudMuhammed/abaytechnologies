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
import ContactForm from "@/components/ContactForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Reveal><RatingBadges /></Reveal>
      <Reveal><HandleEverything /></Reveal>
      <Reveal><WhyUs /></Reveal>
      <Reveal><CoreServices /></Reveal>
      <Reveal><BuildTrust /></Reveal>
      <Reveal><PerformanceSection /></Reveal>
      <Reveal><PrideSection /></Reveal>
      <Reveal><Portfolio /></Reveal>
      <Reveal><CTASection /></Reveal>
      <Reveal><JoinClients /></Reveal>
      <Reveal><ContactForm /></Reveal>
      <Reveal><FAQ /></Reveal>
      <Footer />
    </div>
  );
};

export default Index;
