import { ArrowRight } from "lucide-react";

const coreServices = [
  {
    title: "Website content writing",
    description: "We empower your brand to tell its story authentically, connecting with your audience and building lasting relationships.",
    cta: "Read more about how we do it",
  },
  {
    title: "Visual Brand Identity",
    description: "We partner with you to translate your brand's unique personality into a visual identity that captivates and inspires.",
    cta: "Learn more about this service",
  },
  {
    title: "Website Design",
    description: "Your Vision, Our Expertise. We collaborate with you to create a website that reflects your unique brand identity and exceeds your expectations.",
    cta: "See your new website look",
  },
  {
    title: "Digital Marketing",
    description: "We collaborate with you to develop customized digital marketing strategies that align with your unique goals and target audience.",
    cta: "View our packages",
  },
  {
    title: "Website Management",
    description: "We offer flexible website management plans tailored to your specific needs and budget. Whether you need basic updates, we've got you covered.",
    cta: "Subscribe for our service",
  },
];

const CoreServices = () => {
  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-2">
          Our Core and Comprehensive Services
        </h2>
        <p className="text-foreground/60 text-sm mb-4">
          Build credible brands with our digital services.
        </p>
        <p className="text-foreground/50 text-sm max-w-3xl mb-8">
          We craft compelling websites, optimize your search visibility, and engage your audience on social media to establish a credible and impactful brand identity.
        </p>
        <a href="#contact" className="inline-flex items-center gap-2 text-primary font-semibold text-sm mb-12 hover:underline">
          Contact us now <ArrowRight className="w-4 h-4" />
        </a>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreServices.map((service) => (
            <a
              key={service.title}
              href="#contact"
              className="bg-card border border-border rounded-xl p-6 hover:border-primary transition-colors group block"
            >
              <h3 className="font-heading font-bold text-lg mb-3">{service.title}</h3>
              <p className="text-foreground/60 text-sm leading-relaxed mb-4">{service.description}</p>
              <span className="text-primary text-sm font-semibold group-hover:underline">
                {service.cta} →
              </span>
            </a>
          ))}
        </div>

        <div className="text-center mt-8">
          <a href="#services" className="text-primary text-sm font-semibold hover:underline">
            Learn more about our services →
          </a>
        </div>
      </div>
    </section>
  );
};

export default CoreServices;
