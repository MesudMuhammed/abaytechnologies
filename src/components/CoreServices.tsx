import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import writingIcon from "@/assets/icons/core-writing.svg.asset.json";
import identityIcon from "@/assets/icons/core-identity.svg.asset.json";
import designIcon from "@/assets/icons/core-web-design.svg.asset.json";
import marketingIcon from "@/assets/icons/core-marketing-rocket.svg.asset.json";
import managementIcon from "@/assets/icons/core-management.svg.asset.json";

const coreServices = [
  {
    title: "Website content writing",
    icon: writingIcon.url,
    description: "We empower your brand to tell its story authentically, connecting with your audience and building lasting relationships.",
    cta: "Read more about how we do it",
  },
  {
    title: "Visual Brand Identity",
    icon: identityIcon.url,
    description: "We partner with you to translate your brand's unique personality into a visual identity that captivates and inspires.",
    cta: "Learn more about this service",
  },
  {
    title: "Website Design",
    icon: designIcon.url,
    description: "Your Vision, Our Expertise. We collaborate with you to create a website that reflects your unique brand identity and exceeds your expectations.",
    cta: "See your new website look",
  },
  {
    title: "Digital Marketing",
    icon: marketingIcon.url,
    description: "We collaborate with you to develop customized digital marketing strategies that align with your unique goals and target audience.",
    cta: "View our packages",
  },
  {
    title: "Website Management",
    icon: managementIcon.url,
    description: "We offer flexible website management plans tailored to your specific needs and budget. Whether you need basic updates, we've got you covered.",
    cta: "Subscribe for our service",
  },
];

const CoreServices = () => {
  return (
    <section id="services" className="core-services py-20 lg:py-24 bg-background" aria-labelledby="core-services-title">
      <div className="mx-auto max-w-[1124px] px-6">
        <h2 id="core-services-title" className="mb-10 max-w-full text-[32px] sm:text-5xl font-extrabold leading-[1.334] sm:leading-[1.334] lg:mb-0">
          Our Core and<br /> Comprehensive<br /> <span className="relative inline-block"><span className="relative z-10">Services</span><span aria-hidden="true" className="absolute -left-1 -right-1 bottom-2 h-3 bg-primary" /></span>
        </h2>
        <div className="grid items-stretch gap-6 md:grid-cols-2 lg:-mt-10 lg:grid-cols-3 lg:gap-9">
        <div className="min-w-0 md:col-span-2 lg:col-span-1 lg:pt-[108px]">
        <p className="core-service-gold font-extrabold text-xl leading-[1.3] mb-5">
          Build credible brands with our digital services.
        </p>
        <p className="text-foreground/70 text-base font-light leading-[1.626] mb-4">
          We craft compelling websites, optimize your search visibility, and engage your audience on social media to establish a credible and impactful brand identity.
        </p>
        <Button asChild variant="link" className="core-service-gold h-auto p-0 text-base font-bold underline underline-offset-4">
          <Link to="/contact">Contact us now <ArrowRight className="w-4 h-4" /></Link>
        </Button>
        </div>
          {coreServices.map((service) => (
            <article
              key={service.title}
              className="core-service-card group flex min-w-0 min-h-[370px] lg:min-h-[400px] flex-col rounded-[48px] border px-7 py-9 lg:px-[38px] lg:py-[50px]"
            >
              <img src={service.icon} alt="" aria-hidden="true" loading="lazy" decoding="async" className="mb-3 h-[76px] w-[76px] object-contain object-left" />
              <h3 className="core-service-gold font-extrabold text-xl leading-snug mb-4">{service.title}</h3>
              <p className="text-foreground/70 text-base font-light leading-[1.626] mb-6">{service.description}</p>
              <Button asChild variant="link" className="core-service-gold mt-auto block h-auto whitespace-normal p-0 text-left text-base font-extrabold underline underline-offset-4">
                <Link to="/contact">{service.cta} <span className="inline-block" aria-hidden="true">→</span></Link>
              </Button>
            </article>
          ))}
        </div>

        <div className="flex justify-center lg:justify-end mt-10">
          <Button asChild className="core-services-more h-auto rounded-full px-10 py-4 whitespace-normal text-base font-extrabold">
            <Link to="/services">Learn more about our services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CoreServices;
