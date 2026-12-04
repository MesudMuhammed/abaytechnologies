import ServicePage from "@/components/ServicePage";
import heroImg from "@/assets/services/web-design-hero.jpg";
import galleryImg from "@/assets/services/web-design-gallery.jpg";

const WebDesign = () => (
  <ServicePage
    seoTitle="Website Design & Development in Ethiopia | Abay Technologies"
    seoDescription="Custom website design and development services in Ethiopia. Responsive, SEO-optimized, mobile-first websites that drive results. Abay Technologies Addis Ababa."
    canonical="https://abaytechnologies.vercel.app/services/web-design"
    eyebrow="Web Design & Development"
    heading="Our Custom Web Design Service"
    intro="Your website is your digital storefront, your 24/7 brand ambassador. At Abay Technologies, we understand that first impressions matter. We specialize in creating visually stunning, user-friendly websites that not only capture your brand's essence but also drive results."
    heroImage={heroImg}
    heroImageAlt="Abay Technologies website design service creating tailored branding that resonates with local audience"
    whyTitle="Why Choose Abay Technologies for Your Website Design?"
    whyPoints={[
      { title: "Local Expertise, Global Standards", desc: "We combine our deep understanding of the Ethiopian market with international design best practices to deliver websites that resonate with your audience and meet global standards." },
      { title: "Custom-Tailored Designs", desc: "We don't believe in cookie-cutter solutions. Each website we create is a unique reflection of your brand's identity and goals." },
      { title: "User-Centric Approach", desc: "We prioritize user experience, ensuring your website is intuitive, easy to navigate, and optimized for conversions." },
      { title: "Mobile-First Design", desc: "With the increasing use of mobile devices, we ensure your website looks and performs flawlessly on all screen sizes." },
      { title: "SEO-Optimized", desc: "We build websites with SEO in mind, helping you rank higher in search engine results and attract more organic traffic." },
      { title: "Results-Driven", desc: "We track and analyze your website's performance, making data-driven adjustments to optimize your online presence and achieve your business objectives." },
    ]}
    servicesTitle="Our Website Design Services Include"
    serviceItems={[
      { title: "Custom Website Design", desc: "We create bespoke websites tailored to your specific needs and requirements." },
      { title: "E-commerce Development", desc: "We build powerful online stores that are easy to manage and designed to drive sales." },
      { title: "Website Redesign", desc: "We revamp outdated websites to improve functionality, aesthetics, and user experience." },
      { title: "Landing Page Design", desc: "We create high-converting landing pages optimized for specific marketing campaigns." },
      { title: "Responsive Design", desc: "We ensure your website looks and functions seamlessly across all devices, from desktops to smartphones." },
    ]}
    galleryImage={galleryImg}
    galleryAlt="A successfully delivered website design project for a company in Addis Ababa"
  />
);

export default WebDesign;
