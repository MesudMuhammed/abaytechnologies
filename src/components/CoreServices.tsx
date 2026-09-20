import { ArrowRight } from "lucide-react";

const coreServices = [
  {
    title: "Website Design & Development",
    description: "Custom websites designed to communicate your business clearly and provide an excellent experience across every device.",
    cta: "Learn more",
  },
  {
    title: "Search Engine Optimization",
    description: "Technical and content-focused SEO designed to improve your visibility and help potential customers discover your business.",
    cta: "Learn more",
  },
  {
    title: "Content & Copywriting",
    description: "Clear, professional website content that communicates your services, builds credibility, and guides visitors toward action.",
    cta: "Learn more",
  },
  {
    title: "Digital Marketing",
    description: "Targeted digital marketing strategies designed to increase your online visibility and reach the right audience.",
    cta: "Learn more",
  },
  {
    title: "Brand Identity",
    description: "Professional visual identities that create consistency across your website and other digital channels.",
    cta: "Learn more",
  },
  {
    title: "Website Management",
    description: "Reliable ongoing support to keep your website updated, secure, and performing properly.",
    cta: "Learn more",
  },
];

const CoreServices = () => {
  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-2">
          Our Services
        </h2>
        <p className="text-foreground/50 text-sm max-w-3xl mb-8">
          A complete range of services to establish, strengthen, and maintain a professional digital presence for your business.
        </p>
        <a href="/contact" className="inline-flex items-center gap-2 text-primary font-semibold text-sm mb-12 hover:underline">
          Request a Consultation <ArrowRight className="w-4 h-4" />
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
