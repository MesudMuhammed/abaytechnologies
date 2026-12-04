import ServicePage from "@/components/ServicePage";
import heroImg from "@/assets/services/digital-marketing-hero.jpg";
import galleryImg from "@/assets/services/digital-marketing-gallery.jpg";

const DigitalMarketing = () => (
  <ServicePage
    seoTitle="Digital Marketing Services in Ethiopia | Abay Technologies"
    seoDescription="Results-driven digital marketing services in Ethiopia. SEO, social media, PPC, content, and email marketing. Abay Technologies Addis Ababa."
    canonical="https://abaytechnologies.vercel.app/services/digital-marketing"
    eyebrow="Digital Marketing"
    heading="Our Digital Marketing Service"
    intro="Tired of shouting into the online void? Let Abay Technologies transform your digital presence into a powerful growth engine. We're not just another digital marketing agency in Addis Ababa – we're your local experts, armed with proven strategies and a deep understanding of the Ethiopian market."
    heroImage={heroImg}
    heroImageAlt="Abay Technologies digital marketing service created with tailored branding that resonates with local audience"
    whyTitle="Why Choose Abay Technologies for Digital Marketing?"
    whyPoints={[
      { title: "Local Expertise, Global Impact", desc: "We blend local insights with international best practices to create campaigns that resonate with your audience and deliver measurable results." },
      { title: "Data-Driven Strategies", desc: "We don't rely on guesswork. We use data to analyze your target audience, track campaign performance, and make data-informed decisions to optimize your results." },
      { title: "Full-Service Solutions", desc: "We offer a comprehensive suite of digital marketing services, including SEO, social media marketing, content marketing, paid advertising, and more." },
      { title: "Customized Approach", desc: "We tailor our strategies to your specific business goals and budget, ensuring you get the most out of your digital marketing investment." },
      { title: "Proven Track Record", desc: "We've helped countless businesses in Ethiopia achieve their digital marketing goals, from increased website traffic and brand awareness to lead generation and sales growth." },
    ]}
    servicesTitle="Our Digital Marketing Services"
    serviceItems={[
      { title: "Search Engine Optimization (SEO)", desc: "Boost your website's visibility in search engine results and attract organic traffic." },
      { title: "Social Media Marketing", desc: "Engage your audience on social media platforms, build brand awareness, and drive traffic to your website." },
      { title: "Content Marketing", desc: "Create compelling content that educates, entertains, and converts your audience." },
      { title: "Paid Advertising (PPC)", desc: "Reach your target audience quickly and effectively with targeted paid advertising campaigns." },
      { title: "Email and SMS Marketing", desc: "Nurture leads and drive sales with personalized email and SMS campaigns." },
    ]}
    galleryImage={galleryImg}
    galleryAlt="A successfully delivered digital marketing project for a company in Addis Ababa"
  />
);

export default DigitalMarketing;
