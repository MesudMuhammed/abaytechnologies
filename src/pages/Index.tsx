import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhatYouGet from "@/components/WhatYouGet";
import HandleEverything from "@/components/HandleEverything";
import WhyUs from "@/components/WhyUs";
import CoreServices from "@/components/CoreServices";
import BuildTrust from "@/components/BuildTrust";
import PerformanceSection from "@/components/PerformanceSection";
import PrideSection from "@/components/PrideSection";
import Portfolio from "@/components/Portfolio";
import FounderStory from "@/components/FounderStory";
import CTASection from "@/components/CTASection";
import ContactForm from "@/components/ContactForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Reveal><WhyUs /></Reveal>
      <Reveal><WhatYouGet /></Reveal>
      <Reveal><CoreServices /></Reveal>
      <Reveal><HandleEverything /></Reveal>
      <Reveal><PerformanceSection /></Reveal>
      <Reveal><Portfolio /></Reveal>
      <Reveal><FounderStory /></Reveal>
      <Reveal><BuildTrust /></Reveal>
      <Reveal><PrideSection /></Reveal>
      <Reveal><CTASection /></Reveal>
      <Reveal><ContactForm /></Reveal>
      <Reveal><FAQ /></Reveal>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Index;
