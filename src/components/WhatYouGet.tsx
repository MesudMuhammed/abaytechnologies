import { X, Check, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const negatives = [
  { title: "Just a pretty design", desc: "Looks nice on the homepage but never explains who you are or what to do next." },
  { title: "Just hosting & a domain", desc: "A live URL with no copy, no strategy, no calls to action — and no inquiries." },
  { title: "Just SEO with no strategy", desc: "Traffic that doesn't convert because the page wasn't built to sell anything." },
  { title: "A website that sits there", desc: "No follow-up, no funnel, no growth — just a static brochure on the internet." },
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
    title: "Real Results in 30–60 Days",
    desc: "We help Ethiopian businesses grow inquiries by improving their conversion system.",
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

const WhatYouGet = () => {
  return (
    <section className="relative py-24 bg-background overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/3 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -right-32 w-96 h-96 rounded-full bg-primary/15 blur-3xl pointer-events-none" />

      <div className="relative container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-5 ring-1 ring-primary/20">
            <Sparkles className="w-3.5 h-3.5" />
            The Difference
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black mb-5 leading-[1.05] tracking-tight">
            What You Get <span className="text-gradient-orange">Instead</span><br className="hidden md:block" /> of a Normal Website
          </h2>
          <p className="text-foreground/65 text-base md:text-lg leading-relaxed">
            Other agencies sell websites. We build <span className="text-foreground font-semibold">revenue systems</span> for Ethiopian businesses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* Negatives */}
          <div className="relative bg-card border border-border rounded-3xl p-8 lg:p-10">
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-border">
              <span className="w-10 h-10 rounded-xl bg-foreground/5 flex items-center justify-center">
                <X className="w-5 h-5 text-foreground/40" />
              </span>
              <h3 className="font-heading font-black text-lg text-foreground/60 uppercase tracking-wide">
                What others give you
              </h3>
            </div>
            <ul className="space-y-6">
              {negatives.map((n, i) => (
                <motion.li
                  key={n.title}
                  custom={i}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  className="flex items-start gap-4"
                >
                  <span className="w-7 h-7 rounded-full bg-foreground/5 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X className="w-4 h-4 text-foreground/40" />
                  </span>
                  <div>
                    <p className="font-bold leading-tight text-foreground/60 line-through decoration-foreground/25">{n.title}</p>
                    <p className="text-sm text-foreground/50 mt-1.5 leading-relaxed">{n.desc}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Positives */}
          <div className="relative bg-gradient-to-br from-primary via-primary to-orange-600 text-primary-foreground rounded-3xl p-8 lg:p-10 shadow-[0_20px_60px_-15px_hsl(var(--primary)/0.5)] overflow-hidden">
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-amber-300/20 blur-3xl" />

            <div className="relative flex items-center gap-3 mb-8 pb-6 border-b border-primary-foreground/20">
              <span className="w-10 h-10 rounded-xl bg-primary-foreground/15 flex items-center justify-center backdrop-blur-sm">
                <Check className="w-5 h-5" />
              </span>
              <h3 className="font-heading font-black text-lg uppercase tracking-wide">
                What we build for you
              </h3>
            </div>
            <ul className="relative space-y-6">
              {positives.map((p, i) => (
                <motion.li
                  key={p.title}
                  custom={i}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  className="flex items-start gap-4 group"
                >
                  <span className="w-7 h-7 rounded-full bg-primary-foreground/20 ring-1 ring-primary-foreground/30 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                    <Check className="w-4 h-4 text-primary-foreground" strokeWidth={3} />
                  </span>
                  <div>
                    <p className="font-extrabold leading-tight text-base">{p.title}</p>
                    <p className="text-sm text-primary-foreground/85 mt-1.5 leading-relaxed">{p.desc}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center mt-14">
          <Link
            to="/pricing"
            className="group inline-flex items-center gap-2 bg-foreground text-background font-bold px-10 py-4 rounded-full hover:opacity-90 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
          >
            See Pricing & Get Started
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <p className="text-xs text-foreground/55 mt-4 uppercase tracking-wider font-semibold">
            Trusted by Ethiopian businesses · Built to generate inquiries
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhatYouGet;
