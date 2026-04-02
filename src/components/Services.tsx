import { Monitor, Search, Share2, Palette, Database, PenTool } from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "Web Design & Development",
    description: "We create visually appealing, user-friendly websites optimized for both desktop and mobile devices.",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description: "Our SEO strategies increase your online visibility with thorough keyword research and on/off-page tactics.",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    description: "Engage with your audience on Facebook, Instagram, LinkedIn and Twitter with our content and campaigns.",
  },
  {
    icon: Palette,
    title: "Branding & Content",
    description: "We develop compelling brand stories and high-quality content from logo design to comprehensive brand manuals.",
  },
  {
    icon: Database,
    title: "ERP System Development",
    description: "Streamline your business operations with our customized ERP solutions to manage resources and improve productivity.",
  },
  {
    icon: PenTool,
    title: "Copywriting",
    description: "Professional content creation services including copywriting, graphic design, and video production.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-secondary">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-4">
          Our <span className="text-gradient-orange">Services</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">
          We handle everything so you don't have to. A website needs loads of tasks to win the internet.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-card p-8 rounded-xl card-shadow hover:border-primary border border-border transition-all group"
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
