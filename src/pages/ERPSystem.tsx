import ServicePage from "@/components/ServicePage";
import heroImg from "@/assets/services/erp-hero.jpg";
import galleryImg from "@/assets/services/erp-gallery.jpg";

const ERPSystem = () => (
  <ServicePage
    seoTitle="Custom ERP & CRM Solutions in Ethiopia | Abay Technologies"
    seoDescription="Custom ERP and CRM solutions for Ethiopian businesses. Streamline operations, manage data, and grow with Abay Technologies Addis Ababa."
    canonical="https://abaytechnologies.vercel.app/services/erp"
    eyebrow="ERP & CRM Solutions"
    heading="Our Custom ERP and CRM Solutions"
    intro="Tired of juggling multiple systems and spreadsheets? Frustrated with data silos and a lack of visibility into your business operations? Abay Technologies is here to revolutionize the way you manage your business with custom-built ERP (Enterprise Resource Planning) and CRM (Customer Relationship Management) solutions tailored specifically for the Ethiopian market."
    heroImage={heroImg}
    heroImageAlt="Abay Technologies ERP and CRM solutions for Ethiopian businesses"
    whyTitle="Why Businesses in Ethiopia Need ERP and CRM Systems"
    whyPoints={[
      { title: "Integrated Systems", desc: "Connect your core business processes (finance, inventory, sales, HR, etc.) in one centralized platform, eliminating manual data entry and reducing errors." },
      { title: "Data-Driven Decision Making", desc: "Gain real-time visibility into your business performance with comprehensive reporting and analytics, enabling you to make informed decisions and optimize your strategies." },
      { title: "Improved Efficiency", desc: "Automate repetitive tasks, streamline workflows, and reduce operational costs." },
      { title: "Enhanced Productivity", desc: "Empower your employees with tools that foster collaboration and productivity." },
      { title: "Scalability", desc: "Our ERP solutions are designed to grow with your business, adapting to your changing needs and ensuring long-term value." },
    ]}
    servicesTitle="Benefits of Our CRM Solutions"
    serviceItems={[
      { title: "Enhanced Customer Relationships", desc: "Build stronger relationships with your customers by understanding their preferences, tracking interactions, and providing personalized experiences." },
      { title: "Increased Sales and Revenue", desc: "Identify and target high-potential leads, streamline your sales processes, and improve customer retention." },
      { title: "Improved Customer Service", desc: "Provide timely and personalized support to your customers, increasing satisfaction and loyalty." },
      { title: "Efficient Marketing", desc: "Track the effectiveness of your marketing campaigns and tailor your messages to specific customer segments." },
    ]}
    galleryImage={galleryImg}
    galleryAlt="A successfully delivered ERP and CRM project for a company in Addis Ababa"
  />
);

export default ERPSystem;
