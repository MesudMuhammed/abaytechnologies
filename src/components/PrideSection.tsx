import { ArrowRight } from "lucide-react";

const PrideSection = () => {
  return (
    <section className="py-20 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold leading-tight mb-6">
              Your Website,<br />
              Your <span className="text-gradient-orange">Pride</span>
            </h2>
            <p className="text-foreground/60 text-sm leading-relaxed mb-6 max-w-md">
              We craft digital experiences that you'll be proud to share. From stunning visuals to seamless functionality, your website becomes an extension of your brand identity — one that commands respect and builds lasting impressions.
            </p>
            <p className="text-foreground/60 text-sm leading-relaxed mb-8 max-w-md">
              Our ongoing management ensures your digital presence stays fresh, secure, and ahead of the competition.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-sm text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Get a website that roars your brand <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="relative flex justify-center">
            {/* Desktop mockup placeholder */}
            <div className="w-full max-w-md bg-card border border-border rounded-xl overflow-hidden shadow-2xl">
              <div className="flex items-center gap-1.5 px-3 py-2 bg-secondary/50 border-b border-border">
                <div className="w-2.5 h-2.5 rounded-full bg-destructive/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-primary/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
              </div>
              <div className="p-6 space-y-4">
                <div className="h-4 bg-primary/20 rounded w-3/4" />
                <div className="h-3 bg-foreground/10 rounded w-full" />
                <div className="h-3 bg-foreground/10 rounded w-5/6" />
                <div className="h-32 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-primary/40 font-heading text-sm">Your Website Preview</span>
                </div>
                <div className="h-3 bg-foreground/10 rounded w-full" />
                <div className="h-3 bg-foreground/10 rounded w-2/3" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrideSection;
