import { Quote } from "lucide-react";

const FounderStory = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto grid md:grid-cols-[280px_1fr] gap-10 items-center">
          {/* Portrait card */}
          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary via-orange-500 to-amber-500 p-1.5 shadow-2xl">
              <div className="w-full h-full rounded-3xl bg-card flex items-center justify-center text-7xl font-heading font-black text-primary">
                W
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full shadow-lg">
              Founder · Mesud Technologies
            </div>
          </div>

          {/* Story */}
          <div>
            <span className="inline-block bg-primary/15 text-primary text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-4">
              Why We Exist
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold leading-tight mb-5">
              I built Mesud Technologies because Ethiopian businesses deserve <span className="text-gradient-orange">more than pretty websites</span>.
            </h2>

            <div className="relative pl-6 border-l-2 border-primary/40 space-y-4 text-foreground/75 leading-relaxed">
              <Quote className="absolute -left-3 -top-2 w-5 h-5 text-primary bg-background" />
              <p>
                For 10+ years I watched local agencies sell beautiful designs that did nothing for the business owner. Sites went live, then sat there. No leads. No calls. No sales. Just a digital business card collecting dust.
              </p>
              <p>
                I started Mesud Technologies with one rule: <strong className="text-foreground">a website only counts if it brings customers.</strong> That's why we obsess over conversion, local SEO, and the messy real-world stuff most agencies skip — Telebirr integration, slow-3G performance, Amharic content, weekend support.
              </p>
              <p>
                Today we're proud to help Ethiopian businesses — from cafés in Bole to hotels in Hawassa — actually grow because of their website, not in spite of it. That's the standard. That's the promise.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-6 text-sm">
              <div>
                <div className="font-heading font-black text-2xl text-primary">10+</div>
                <div className="text-foreground/60">Years experience</div>
              </div>
              <div>
                <div className="font-heading font-black text-2xl text-primary">80+</div>
                <div className="text-foreground/60">Businesses served</div>
              </div>
              <div>
                <div className="font-heading font-black text-2xl text-primary">100%</div>
                <div className="text-foreground/60">Money-back promise</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderStory;
