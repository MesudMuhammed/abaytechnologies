import { X, Check } from "lucide-react";
import { Link } from "react-router-dom";

const negatives = [
  { title: "Just a pretty design", desc: "Looks nice on the homepage but never explains who you are or what to do next." },
  { title: "Just hosting & a domain", desc: "A live URL with no copy, no strategy, no calls to action — and no inquiries." },
  { title: "Just SEO with no strategy", desc: "Traffic that doesn't convert because the page wasn't built to sell anything." },
  { title: "A website that sits there doing nothing", desc: "No follow-up, no funnel, no growth — just a static brochure on the internet." },
];

const positives = [
  {
    title: "A Customer Acquisition System",
    desc: "Every page, button, and word is engineered to turn strangers into paying customers.",
  },
  {
    title: "A Lead Generation Engine",
    desc: "WhatsApp, calls, forms and funnels that bring inquiries to your phone — every week.",
  },
  {
    title: "A Conversion-Focused Website",
    desc: "Built on proven frameworks that increase inquiries, not just visits.",
  },
  {
    title: "Real Business Results in 30–60 Days",
    desc: "We help Ethiopian businesses grow inquiries by improving their website's conversion system.",
  },
];

const WhatYouGet = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <span className="inline-block bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-5">
            The Difference
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-black mb-4 leading-tight">
            What You Get <span className="text-primary">Instead</span> of a Normal Website
          </h2>
          <p className="text-foreground/70 text-base md:text-lg">
            Other agencies sell websites. We build revenue systems for Ethiopian businesses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-10">
          {/* Negatives */}
          <div className="bg-card border border-border rounded-3xl p-8">
            <h3 className="font-heading font-black text-xl mb-6 text-foreground/70">
              ❌ What other agencies give you
            </h3>
            <ul className="space-y-5">
              {negatives.map((n) => (
                <li key={n.title} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-foreground/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5 text-foreground/50" />
                  </span>
                  <div>
                    <p className="font-bold leading-tight text-foreground/70 line-through decoration-foreground/30">{n.title}</p>
                    <p className="text-sm text-foreground/55 mt-1 leading-relaxed">{n.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Positives */}
          <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-3xl p-8 shadow-2xl">
            <h3 className="font-heading font-black text-xl mb-6">
              ✔ What we build for you
            </h3>
            <ul className="space-y-5">
              {positives.map((p) => (
                <li key={p.title} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary-foreground/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-primary-foreground" />
                  </span>
                  <div>
                    <p className="font-bold leading-tight">{p.title}</p>
                    <p className="text-sm text-primary-foreground/85 mt-1 leading-relaxed">{p.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center mt-12">
          <Link
            to="/pricing"
            className="inline-block bg-foreground text-background font-bold px-10 py-4 rounded-full hover:opacity-90 transition shadow-lg"
          >
            See Pricing & Get Started →
          </Link>
          <p className="text-xs text-foreground/55 mt-3 uppercase tracking-wider font-semibold">
            Trusted by Ethiopian businesses · Built to generate inquiries
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhatYouGet;
