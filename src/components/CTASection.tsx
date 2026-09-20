import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
          A Professional Digital Presence Starts Here
        </h2>
        <p className="text-foreground/60 text-sm max-w-3xl mx-auto mb-8 leading-relaxed">
          Whether you are launching a new business, rebuilding an existing website, or looking to improve your online presence, we can help you create a digital experience that represents your business with confidence.
        </p>
        <a
          href="/contact"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-sm text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Request a Consultation <ArrowRight className="w-4 h-4" />
        </a>

      </div>
    </section>
  );
};

export default CTASection;
