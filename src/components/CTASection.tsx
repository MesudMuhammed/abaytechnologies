import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
          We're Selective, Just Like You
        </h2>
        <p className="text-foreground/60 text-sm max-w-3xl mx-auto mb-8 leading-relaxed">
          We've been told we are not the cheapest option, but we deliver unmatched quality and excellence. We partner with companies who value a thoughtful, results-oriented approach. Our satisfied clients, both local and abroad, can vouch for this. We are ready to give you a service that you would definitely recommend.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-sm text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Contact us <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};

export default CTASection;
