import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AuthorityBar from "@/components/AuthorityBar";
import WhatYouGet from "@/components/WhatYouGet";
import HandleEverything from "@/components/HandleEverything";
import WhyUs from "@/components/WhyUs";
import CoreServices from "@/components/CoreServices";
import BuildTrust from "@/components/BuildTrust";
import PerformanceSection from "@/components/PerformanceSection";
import PrideSection from "@/components/PrideSection";
import Portfolio from "@/components/Portfolio";
import CaseStudies from "@/components/CaseStudies";
import Testimonials from "@/components/Testimonials";
import RiskReversal from "@/components/RiskReversal";
import FounderStory from "@/components/FounderStory";
import LeadMagnet from "@/components/LeadMagnet";
import CTASection from "@/components/CTASection";
import JoinClients from "@/components/JoinClients";
import ContactForm from "@/components/ContactForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import StickyCTA from "@/components/StickyCTA";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <AuthorityBar />
      <Reveal><WhyUs /></Reveal>
      <Reveal><WhatYouGet /></Reveal>
      <Reveal><CoreServices /></Reveal>
      <Reveal><CaseStudies /></Reveal>
      <Reveal><Testimonials /></Reveal>
      <Reveal><RiskReversal /></Reveal>
      <Reveal><HandleEverything /></Reveal>
      <Reveal><PerformanceSection /></Reveal>
      <Reveal><Portfolio /></Reveal>
      <Reveal><FounderStory /></Reveal>
      <Reveal><BuildTrust /></Reveal>
      <Reveal><PrideSection /></Reveal>
      <Reveal><JoinClients /></Reveal>
      <Reveal><LeadMagnet /></Reveal>
      <Reveal><CTASection /></Reveal>
      <Reveal><ContactForm /></Reveal>
      <Reveal><FAQ /></Reveal>
      <Footer />
      <WhatsAppFloat />
      <StickyCTA />
    </div>
  );
};

export default Index;
