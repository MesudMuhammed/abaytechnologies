import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
          We Build Websites That Create Sales
        </h2>
        <p className="text-foreground/60 text-sm max-w-3xl mx-auto mb-8 leading-relaxed">
          Your website should be your hardest-working salesperson — bringing in leads, calls, and customers around the clock. We design conversion-focused websites backed by sharp copywriting, local SEO, and digital marketing so every visitor has a clear path to becoming a paying customer. If you're ready to turn your website into a real sales engine, let's talk.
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
