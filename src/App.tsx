import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import TawkTo from "./components/TawkTo.tsx";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index.tsx";
const Services = lazy(() => import("./pages/Services.tsx"));
const PortfolioPage = lazy(() => import("./pages/PortfolioPage.tsx"));
const Pricing = lazy(() => import("./pages/Pricing.tsx"));
const Blog = lazy(() => import("./pages/Blog.tsx"));
const BlogPost = lazy(() => import("./pages/BlogPost.tsx"));
const Careers = lazy(() => import("./pages/Careers.tsx"));
const Contact = lazy(() => import("./pages/Contact.tsx"));
const SEOServices = lazy(() => import("./pages/SEOServices.tsx"));
const Copywriting = lazy(() => import("./pages/Copywriting.tsx"));
const BrandDesign = lazy(() => import("./pages/BrandDesign.tsx"));
const WebDesign = lazy(() => import("./pages/WebDesign.tsx"));
const DigitalMarketing = lazy(() => import("./pages/DigitalMarketing.tsx"));
const WebsiteManagement = lazy(() => import("./pages/WebsiteManagement.tsx"));
const ERPSystem = lazy(() => import("./pages/ERPSystem.tsx"));
const ProjectRequest = lazy(() => import("./pages/ProjectRequest.tsx"));
const Success = lazy(() => import("./pages/Success.tsx"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy.tsx"));
const ThankYou = lazy(() => import("./pages/ThankYou.tsx"));
const NotFoundPage = lazy(() => import("./pages/ErrorRoutes.tsx").then((module) => ({ default: module.NotFoundPage })));
const Unauthorized = lazy(() => import("./pages/ErrorRoutes.tsx").then((module) => ({ default: module.Unauthorized })));
const Forbidden = lazy(() => import("./pages/ErrorRoutes.tsx").then((module) => ({ default: module.Forbidden })));
const ServerError = lazy(() => import("./pages/ErrorRoutes.tsx").then((module) => ({ default: module.ServerError })));
const ServiceUnavailable = lazy(() => import("./pages/ErrorRoutes.tsx").then((module) => ({ default: module.ServiceUnavailable })));
const PillarWebDesignEthiopia = lazy(() => import("./pages/PillarWebDesignEthiopia.tsx"));
const AddisAbabaPage = lazy(() => import("./pages/locations/AddisAbaba.tsx"));
const EthiopiaPage = lazy(() => import("./pages/locations/Ethiopia.tsx"));
const WebDeveloperEthiopiaPage = lazy(() => import("./pages/locations/WebDeveloperEthiopia.tsx"));
const SubCityRoute = lazy(() => import("./pages/locations/SubCityRoute.tsx"));
const Industries = lazy(() => import("./pages/Industries.tsx"));
const IndustryRoute = lazy(() => import("./pages/IndustryRoute.tsx"));
const Admin = lazy(() => import("./pages/Admin.tsx"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <Helmet>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&family=Open+Sans:wght@400;500;600&family=Great+Vibes&family=Dancing+Script:wght@600;700&display=swap" />
      </Helmet>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Suspense fallback={<div className="min-h-screen bg-background" role="status" aria-label="Loading page" />} >
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/seo" element={<SEOServices />} />
            <Route path="/services/copywriting" element={<Copywriting />} />
            <Route path="/services/branding" element={<BrandDesign />} />
            <Route path="/services/web-design" element={<WebDesign />} />
            <Route path="/services/digital-marketing" element={<DigitalMarketing />} />
            <Route path="/services/website-management" element={<WebsiteManagement />} />
            <Route path="/services/erp" element={<ERPSystem />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/guides/website-design-ethiopia" element={<PillarWebDesignEthiopia />} />
            <Route path="/locations/addis-ababa" element={<AddisAbabaPage />} />
            <Route path="/locations/ethiopia" element={<EthiopiaPage />} />
            <Route path="/locations/web-developer-ethiopia" element={<WebDeveloperEthiopiaPage />} />
            <Route path="/locations/:slug" element={<SubCityRoute />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/industries/:slug" element={<IndustryRoute />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/project-request" element={<ProjectRequest />} />
            <Route path="/success" element={<Success />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/401" element={<Unauthorized />} />
            <Route path="/403" element={<Forbidden />} />
            <Route path="/500" element={<ServerError />} />
            <Route path="/503" element={<ServiceUnavailable />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          </Suspense>
          <TawkTo />
        </BrowserRouter>
      </TooltipProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
