import ServicePage from "@/components/ServicePage";
import heroImg from "@/assets/services/copywriting-hero.jpg";
import galleryImg from "@/assets/services/copywriting-gallery.jpg";

const Copywriting = () => (
  <ServicePage
    seoTitle="Website Copywriting Services in Ethiopia | Abay Technologies"
    seoDescription="Professional, SEO-optimized website copywriting services in Ethiopia. Compelling content that converts visitors into customers. Abay Technologies Addis Ababa."
    canonical="https://abaytechnologies.vercel.app/services/copywriting"
    eyebrow="Website Copywriting"
    heading="Our Website Copywriting Service"
    intro="We Captivate Your Audience with Compelling Website Content. In today's digital age, your website is your virtual storefront. It's the first impression potential customers have of your brand, and it's crucial to make it count. That's where Abay Technologies' website content writing services come in."
    heroImage={heroImg}
    heroImageAlt="Abay Technologies copywriter writing tailored content that resonates with local audience"
    whyTitle="Why Choose Abay Technologies for Your Website Content?"
    whyPoints={[
      { title: "Local Expertise", desc: "We understand the Ethiopian market and tailor content that resonates with your local audience. We weave in cultural references, language nuances, and local insights that connect with your customers on a personal level." },
      { title: "SEO-Optimized Content", desc: "We don't just write well; we write strategically. Our content is optimized for search engines, using relevant keywords and phrases to improve your website's visibility and attract organic traffic." },
      { title: "Engaging and Persuasive", desc: "Our team of talented writers crafts content that captures attention, tells your brand's story, and compels visitors to take action. We turn your website into a powerful marketing tool." },
      { title: "Tailored to Your Needs", desc: "Whether you need website copy, blog posts, product descriptions, or social media content, we create content that aligns with your brand's voice and objectives." },
    ]}
    servicesTitle="Our Website Content Writing Services Include"
    serviceItems={[
      { title: "Website Copywriting", desc: "Crafting compelling and informative content for your homepage, about us page, services pages, and more." },
      { title: "Blog Writing", desc: "Creating engaging blog posts that inform, educate, and entertain your audience, driving traffic and building authority." },
      { title: "Product Descriptions", desc: "Writing persuasive product descriptions that highlight features, benefits, and unique selling points to increase sales." },
      { title: "SEO Content", desc: "Optimizing your website content for search engines to improve your rankings and attract organic traffic." },
      { title: "Social Media Content", desc: "Crafting engaging posts, captions, and ad copy for various social media platforms." },
    ]}
    galleryImage={galleryImg}
    galleryAlt="Abay Technologies copywriting system developing unique content for an Ethiopian business"
  />
);

export default Copywriting;
