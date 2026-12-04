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
import JoinClients from "@/components/JoinClients";
import Selective from "@/components/Selective";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import SEO from "@/components/SEO";

const homeJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Abay Technologies — Web Design, SEO & Digital Marketing in Ethiopia",
    url: "https://abaytechnologies.vercel.app/",
    description:
      "Ethiopian digital agency delivering conversion-focused web design, SEO, branding, and digital marketing for businesses in Addis Ababa and beyond.",
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", url: "https://abaytechnologies.vercel.app/", name: "Abay Technologies" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://abaytechnologies.vercel.app/" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Web design, SEO, branding, and digital marketing",
    provider: { "@type": "Organization", name: "Abay Technologies", url: "https://abaytechnologies.vercel.app/" },
    areaServed: [
      { "@type": "Country", name: "Ethiopia" },
      { "@type": "City", name: "Addis Ababa" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Design & Development" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO Services" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Digital Marketing" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Branding & Graphic Design" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Copywriting" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "ERP & CRM Systems" } },
      ],
    },
  },
];

const Index = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="Abay Technologies — Web Design, SEO & Digital Marketing in Ethiopia"
        description="Ethiopia's results-driven digital agency. Custom web design, SEO, branding, copywriting, digital marketing, and ERP systems for businesses in Addis Ababa and beyond."
        path="/"
        keywords="web design Ethiopia, SEO Ethiopia, digital marketing Addis Ababa, web development Ethiopia, branding agency Ethiopia, Abay Technologies"
        jsonLd={homeJsonLd}
      />
      <Navbar />
      <main>
        <h1 className="sr-only">Abay Technologies — Web Design, SEO & Digital Marketing Agency in Ethiopia</h1>
        <Hero />
        <Reveal><WhyUs /></Reveal>
        <Reveal><WhatYouGet /></Reveal>
        <Reveal><CoreServices /></Reveal>
        <Reveal><HandleEverything /></Reveal>
        <Reveal><PerformanceSection /></Reveal>
        <Reveal><Portfolio /></Reveal>
        <Reveal><Selective /></Reveal>
        <Reveal><JoinClients /></Reveal>
        <Reveal><BuildTrust /></Reveal>
        <Reveal><PrideSection /></Reveal>
        <Reveal><CTASection /></Reveal>
        <Reveal><FAQ /></Reveal>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
