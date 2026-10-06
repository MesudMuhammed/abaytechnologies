import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import TawkTo from "./components/TawkTo.tsx";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index.tsx";
import Services from "./pages/Services.tsx";
import PortfolioPage from "./pages/PortfolioPage.tsx";
import Pricing from "./pages/Pricing.tsx";
import Blog from "./pages/Blog.tsx";
import BlogPost from "./pages/BlogPost.tsx";
import Careers from "./pages/Careers.tsx";
import Contact from "./pages/Contact.tsx";
import SEOServices from "./pages/SEOServices.tsx";
import Copywriting from "./pages/Copywriting.tsx";
import BrandDesign from "./pages/BrandDesign.tsx";
import WebDesign from "./pages/WebDesign.tsx";
import DigitalMarketing from "./pages/DigitalMarketing.tsx";
import WebsiteManagement from "./pages/WebsiteManagement.tsx";
import ERPSystem from "./pages/ERPSystem.tsx";
import ProjectRequest from "./pages/ProjectRequest.tsx";
import Success from "./pages/Success.tsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.tsx";
import ThankYou from "./pages/ThankYou.tsx";
import { NotFoundPage, Unauthorized, Forbidden, ServerError, ServiceUnavailable } from "./pages/ErrorRoutes.tsx";
import PillarWebDesignEthiopia from "./pages/PillarWebDesignEthiopia.tsx";
import AddisAbabaPage from "./pages/locations/AddisAbaba.tsx";
import EthiopiaPage from "./pages/locations/Ethiopia.tsx";
import WebDeveloperEthiopiaPage from "./pages/locations/WebDeveloperEthiopia.tsx";
import SubCityRoute from "./pages/locations/SubCityRoute.tsx";
import Industries from "./pages/Industries.tsx";
import IndustryRoute from "./pages/IndustryRoute.tsx";
import Admin from "./pages/Admin.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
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
          <TawkTo />
        </BrowserRouter>
      </TooltipProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
