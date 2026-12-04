import ServicePage from "@/components/ServicePage";
import heroImg from "@/assets/services/branding-hero.jpg";
import galleryImg from "@/assets/services/branding-gallery.jpg";

const BrandDesign = () => (
  <ServicePage
    seoTitle="Logo & Brand Design Services in Ethiopia | Abay Technologies"
    seoDescription="Professional logo design and visual brand identity services in Ethiopia. Create a memorable brand that stands out. Abay Technologies Addis Ababa."
    canonical="https://abaytechnologies.vercel.app/services/branding"
    eyebrow="Branding & Visual Identity"
    heading="Our Visual Brand Identity Service"
    intro="Your brand's visual identity is more than just a logo. It's the face of your company, the first impression you make on your audience. At Abay Technologies, we understand the power of visual storytelling. Our team of expert designers will work closely with you to craft a unique visual identity that captures the essence of your brand and leaves a lasting impact."
    heroImage={heroImg}
    heroImageAlt="Abay Technologies graphic designer creating tailored branding that resonates with local audience"
    whyTitle="Why Choose Abay Technologies for Your Visual Branding?"
    whyPoints={[
      { title: "Local Expertise", desc: "We understand the Ethiopian market and can tailor your visual identity to resonate with your local audience." },
      { title: "Creative Excellence", desc: "Our award-nominated designers are passionate about creating visually stunning and effective brand identities." },
      { title: "Client-Centric Approach", desc: "We work closely with you to understand your brand's vision and goals, ensuring your visual identity reflects your unique personality." },
      { title: "Proven Results", desc: "We've helped countless businesses in Ethiopia establish strong, recognizable brands that stand out in the marketplace." },
    ]}
    servicesTitle="Make Your Brand Unforgettable"
    serviceItems={[
      { title: "Logo Design", desc: "A memorable logo is the cornerstone of your brand identity. We'll create a logo that's both visually appealing and strategically aligned with your brand's values." },
      { title: "Brand Style Guide Development", desc: "We'll develop a comprehensive style guide that outlines your brand's visual elements, ensuring consistency across all platforms and touchpoints." },
      { title: "Custom Graphics and Illustrations", desc: "We'll create unique graphics and illustrations that enhance your brand's visual appeal and storytelling." },
      { title: "Marketing Collateral Design", desc: "We'll design eye-catching brochures, flyers, and other marketing materials that align with your brand identity and drive results." },
      { title: "Website Design", desc: "Your website is often the first point of contact with your audience. We'll design a website that's visually stunning, user-friendly, and reflects your brand's personality." },
    ]}
    galleryImage={galleryImg}
    galleryAlt="A successfully delivered branding materials design for a company in Addis Ababa"
  />
);

export default BrandDesign;
