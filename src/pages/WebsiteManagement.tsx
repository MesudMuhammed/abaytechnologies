import ServicePage from "@/components/ServicePage";
import heroImg from "@/assets/services/website-management-hero.jpg";
import galleryImg from "@/assets/services/website-management-gallery.jpg";

const WebsiteManagement = () => (
  <ServicePage
    seoTitle="Website Management Services in Ethiopia | Abay Technologies"
    seoDescription="Professional website management and maintenance services in Ethiopia. Security, updates, monitoring, and 24/7 support. Abay Technologies Addis Ababa."
    canonical="https://abaytechnologies.vercel.app/services/website-management"
    eyebrow="Website Management"
    heading="Our Website Management Service"
    intro="Tired of dealing with website headaches? Let Abay Technologies take the reins! Our expert team provides comprehensive website management services that keep your site running smoothly, securely, and optimally. We handle the technical details so you can focus on what truly matters – your business."
    heroImage={heroImg}
    heroImageAlt="Abay Technologies website management service providing comprehensive maintenance that keeps your site running smoothly"
    whyTitle="Why Choose Us for Your Website Management?"
    whyPoints={[
      { title: "Proactive Maintenance", desc: "We don't just fix problems; we prevent them. We regularly monitor your site for potential issues, ensuring optimal performance and security." },
      { title: "Timely Updates", desc: "We keep your website content and plugins up-to-date, maximizing SEO ranking, protecting it from vulnerabilities and ensuring compatibility with the latest technologies." },
      { title: "Security & Backups", desc: "We implement robust security measures and perform regular backups to safeguard your website from threats and data loss." },
      { title: "Performance Optimization", desc: "We optimize your website's speed and performance, ensuring a seamless user experience and boosting your search engine rankings." },
      { title: "24/7 Technical Support", desc: "Our friendly and knowledgeable support team is always available to answer your questions and address any concerns." },
    ]}
    servicesTitle="Our Website Management Services"
    serviceItems={[
      { title: "Website Monitoring", desc: "24/7 monitoring for uptime, security threats, and performance issues." },
      { title: "Speed & Performance Optimization", desc: "Improving your website's loading speed and overall performance." },
      { title: "Security Scans & Vulnerability Patches", desc: "Identifying and fixing security vulnerabilities before they become a problem." },
      { title: "Content Updates & Changes", desc: "Adding new content, updating existing pages, and making design modifications." },
      { title: "Technical Support", desc: "On-demand technical support for any website-related issues." },
    ]}
    galleryImage={galleryImg}
    galleryAlt="A successfully delivered website management project for a company in Addis Ababa"
  />
);

export default WebsiteManagement;
