import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Check, Zap, Star, Rocket, ShieldCheck, Clock, Smartphone, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import PriceCalculator from "@/components/PriceCalculator";
import { formatEtb, packagePrices } from "@/data/pricingData";

type Tier = {
  name: string;
  tagline: string;
  price: string;
  perceivedValue: string;
  highlight?: boolean;
  badge?: string;
  icon: typeof Zap;
  outcome: string;
  features: string[];
  cta: string;
  ctaHref: string;
};

const tiers: Tier[] = [
  {
    name: "Starter",
    tagline: "Launch fast. Look credible. Start getting calls.",
    price: new Intl.NumberFormat("en-US").format(packagePrices.starter),
    perceivedValue: "Worth 40,000+ ETB",
    icon: Zap,
    outcome: "Perfect for new businesses that need a professional online presence that converts visitors into phone calls and DMs — fast.",
    features: [
      "Modern 5-page conversion website",
      "Mobile-optimized & lightning fast",
      "WhatsApp + Call buttons that drive leads",
      "Google-ready basic SEO setup",
      "Contact form → straight to your inbox",
      "Free domain consultation",
      "Delivered in 7 days",
    ],
    cta: "Get Started",
    ctaHref: "/contact",
  },
  {
    name: "Growth System",
    tagline: "The system that pays for itself in the first month.",
    price: new Intl.NumberFormat("en-US").format(packagePrices.growth),
    perceivedValue: "Worth 95,000+ ETB",
    highlight: true,
    badge: "Most Popular",
    icon: Star,
    outcome: "A complete lead-generation machine built to bring you new customers every single week — not just a website.",
    features: [
      "Everything in Starter, plus:",
      "High-converting 10-page website",
      "Lead capture funnels & landing pages",
      "Advanced SEO (rank on Google for your city)",
      "Google Business Profile optimization",
      "Social media setup (Facebook, Instagram, TikTok)",
      "1 month of content + ad creative",
      "Analytics dashboard — see your ROI live",
      "Priority support & 2 free revisions/month",
    ],
    cta: "Get Started",
    ctaHref: "/contact",
  },
  {
    name: "Business Automation",
    tagline: "Scale without hiring. Automate the boring stuff.",
    price: new Intl.NumberFormat("en-US").format(packagePrices.automation),
    perceivedValue: "Worth 250,000+ ETB",
    icon: Rocket,
    outcome: "For serious businesses ready to dominate their market with automation, ERP and a sales engine that runs 24/7.",
    features: [
      "Everything in Growth System, plus:",
      "Custom ERP / CRM dashboard",
      "Automated invoicing & payment tracking",
      "Customer database & follow-up automation",
      "E-commerce or booking system",
      "Multi-user team accounts & roles",
      "WhatsApp Business API integration",
      "Dedicated account manager",
      "3 months of marketing management included",
      "Quarterly growth strategy sessions",
    ],
    cta: "Book a Call",
    ctaHref: "/contact",
  },
];

const trustItems = [
  { icon: Users, label: "Trusted by 80+ local businesses" },
  { icon: Clock, label: "Fast 7-day delivery" },
  { icon: Smartphone, label: "100% mobile optimized" },
  { icon: ShieldCheck, label: "Money-back guarantee" },
];

const Pricing = () => {
  const [view, setView] = useState<"packages" | "custom">("packages");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Pricing — Affordable Plans That Pay For Themselves | Abay Technologies</title>
        <meta name="description" content={`Transparent website pricing in Ethiopian Birr. Starter ${formatEtb(packagePrices.starter)}, Growth System ${formatEtb(packagePrices.growth)}, and Business Automation ${formatEtb(packagePrices.automation)}.`} />
      </Helmet>
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-16 bg-gradient-to-br from-primary/15 via-background to-background">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <Reveal>
            <span className="inline-block bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-5">
              Current 2026 pricing in ETB · No hidden fees
            </span>
            <h1 className="font-heading text-4xl md:text-6xl font-black mb-5 leading-tight">
              Pick the plan that <span className="text-primary">grows</span> your business.
            </h1>
            <p className="text-foreground/70 text-base md:text-lg max-w-2xl mx-auto">
              We don't just build websites — we build systems that bring you customers.
              Choose the package that matches your ambition. Every plan is designed to pay for itself.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full">
              💳 2 & 3 payment plans available · Prices reviewed for current market costs
            </p>
          </Reveal>
        </div>
      </section>

      {/* Choose how to see pricing */}
      <section className="pb-4">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="grid grid-cols-2 gap-2 rounded-full border border-border bg-card p-2">
            <button
              type="button"
              onClick={() => setView("packages")}
              aria-pressed={view === "packages"}
              className={`rounded-full px-4 py-3 text-sm font-bold transition-all ${
                view === "packages" ? "bg-primary text-primary-foreground shadow-lg" : "text-foreground/70 hover:text-primary"
              }`}
            >
              All-in-One Packages
            </button>
            <button
              type="button"
              onClick={() => setView("custom")}
              aria-pressed={view === "custom"}
              className={`rounded-full px-4 py-3 text-sm font-bold transition-all ${
                view === "custom" ? "bg-primary text-primary-foreground shadow-lg" : "text-foreground/70 hover:text-primary"
              }`}
            >
              Build a Custom Price
            </button>
          </div>
          <p className="mt-3 text-center text-xs text-foreground/60">
            {view === "packages"
              ? "Ready-made plans with everything included — the fastest way to start."
              : "Have special requirements? Build your own package and see the price instantly."}
          </p>
        </div>
      </section>

      {view === "custom" && <PriceCalculator />}

      {view === "packages" && (
      <>
      {/* Pricing tiers */}
      <section className="border-t border-border py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {tiers.map((tier, i) => {
              const Icon = tier.icon;
              return (
                <Reveal key={tier.name} delay={i * 0.1}>
                  <div
                    className={`relative h-full rounded-3xl p-8 flex flex-col transition-all duration-300 ${
                      tier.highlight
                        ? "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-2xl scale-100 md:scale-105 border-2 border-primary"
                        : "bg-card border border-border hover:border-primary/40 hover:-translate-y-1"
                    }`}
                  >
                    {tier.badge && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs font-black uppercase tracking-wider px-4 py-1.5 rounded-full shadow-lg">
                        ⭐ {tier.badge}
                      </span>
                    )}

                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${tier.highlight ? "bg-primary-foreground/20" : "bg-primary/10"}`}>
                        <Icon className={`w-5 h-5 ${tier.highlight ? "text-primary-foreground" : "text-primary"}`} />
                      </div>
                      <h3 className="font-heading text-2xl font-black">{tier.name}</h3>
                    </div>

                    <p className={`text-sm mb-6 ${tier.highlight ? "text-primary-foreground/90" : "text-foreground/60"}`}>
                      {tier.tagline}
                    </p>

                    <div className="mb-1">
                      <span className="text-5xl font-black font-heading">{tier.price}</span>
                      <span className={`text-base font-semibold ml-2 ${tier.highlight ? "text-primary-foreground/80" : "text-foreground/60"}`}>ETB</span>
                    </div>
                    <p className={`text-xs font-bold uppercase tracking-wider mb-6 ${tier.highlight ? "text-primary-foreground/90" : "text-primary"}`}>
                      {tier.perceivedValue}
                    </p>

                    <p className={`text-sm leading-relaxed mb-6 ${tier.highlight ? "text-primary-foreground/95" : "text-foreground/75"}`}>
                      {tier.outcome}
                    </p>

                    <ul className="space-y-3 mb-8 flex-1">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm">
                          <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${tier.highlight ? "text-primary-foreground" : "text-primary"}`} />
                          <span className={tier.highlight ? "text-primary-foreground/95" : "text-foreground/85"}>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={tier.ctaHref}
                      className={`w-full text-center font-bold py-4 rounded-full transition-all ${
                        tier.highlight
                          ? "bg-foreground text-background hover:opacity-90"
                          : "bg-primary text-primary-foreground hover:opacity-90"
                      }`}
                    >
                      {tier.cta} →
                    </Link>
                    <Link
                      to="/contact"
                      className={`w-full text-center font-semibold py-3 mt-2 rounded-full text-sm transition-all ${
                        tier.highlight
                          ? "text-primary-foreground/90 hover:text-primary-foreground"
                          : "text-foreground/70 hover:text-primary"
                      }`}
                    >
                      Book a Call
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Trust strip */}
          <Reveal>
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {trustItems.map((t) => {
                const I = t.icon;
                return (
                  <div key={t.label} className="flex flex-col items-center text-center gap-2">
                    <I className="w-6 h-6 text-primary" />
                    <span className="text-xs md:text-sm font-semibold text-foreground/80">{t.label}</span>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-16 bg-card/40">
        <div className="container mx-auto px-4 max-w-5xl">
          <Reveal>
            <h2 className="font-heading text-3xl md:text-4xl font-black text-center mb-3">
              Compare what you get
            </h2>
            <p className="text-center text-foreground/65 mb-12 max-w-2xl mx-auto">
              See exactly how each plan stacks up — and why the Growth System is the smartest investment.
            </p>
          </Reveal>

          <Reveal>
            <div className="overflow-x-auto rounded-2xl border border-border bg-background">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-card">
                    <th className="text-left p-4 font-heading font-bold">Feature</th>
                    <th className="p-4 font-heading font-bold text-center">Starter</th>
                    <th className="p-4 font-heading font-bold text-center bg-primary text-primary-foreground">Growth ⭐</th>
                    <th className="p-4 font-heading font-bold text-center">Business</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Professional website", "5 pages", "10 pages", "Unlimited"],
                    ["Mobile optimized", true, true, true],
                    ["SEO setup", "Basic", "Advanced", "Advanced + ongoing"],
                    ["Lead capture funnels", false, true, true],
                    ["Social media setup", false, true, true],
                    ["Content & ad creative", false, "1 month", "3 months"],
                    ["Analytics dashboard", false, true, true],
                    ["ERP / CRM system", false, false, true],
                    ["Automation & workflows", false, false, true],
                    ["Dedicated account manager", false, false, true],
                    ["Delivery time", "7 days", "14 days", "21 days"],
                  ].map((row, i) => (
                    <tr key={i} className="border-t border-border">
                      <td className="p-4 font-semibold">{row[0] as string}</td>
                      {row.slice(1).map((cell, j) => (
                        <td key={j} className={`p-4 text-center ${j === 1 ? "bg-primary/5" : ""}`}>
                          {typeof cell === "boolean" ? (
                            cell ? <Check className="w-5 h-5 text-primary inline" /> : <span className="text-foreground/30">—</span>
                          ) : (
                            <span className="text-foreground/85">{cell}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ROI / Why Growth pays for itself */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <Reveal>
            <div className="bg-gradient-to-br from-primary to-primary/70 text-primary-foreground rounded-3xl p-10 md:p-14 text-center shadow-2xl">
              <span className="inline-block bg-primary-foreground/15 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-5">
                Real talk
              </span>
              <h2 className="font-heading text-3xl md:text-5xl font-black mb-5 leading-tight">
                The Growth System pays for itself in the first month.
              </h2>
              <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
                Just <strong>2–3 new customers</strong> from your new website covers the whole investment.
                Everything after that? <strong>Pure profit.</strong>
              </p>
              <Link
                to="/contact"
                className="inline-block bg-foreground text-background font-bold px-10 py-5 rounded-full text-lg hover:opacity-90 transition shadow-lg"
              >
                Book a Free Strategy Call →
              </Link>
              <p className="text-xs text-primary-foreground/70 mt-4">No pressure. No spam. Just a real conversation about your goals.</p>
            </div>
          </Reveal>
        </div>
      </section>
      </>
      )}

      {/* FAQ-ish reassurance */}
      <section className="py-16 bg-card/40">
        <div className="container mx-auto px-4 max-w-4xl grid md:grid-cols-3 gap-6">
          {[
            { q: "Can I upgrade later?", a: "Yes — start small and scale up anytime. We'll credit what you've already paid." },
            { q: "What if I'm not happy?", a: "We offer a 14-day money-back guarantee. If we don't deliver, you don't pay." },
            { q: "Do you accept installments?", a: "Yes. We offer 2-payment and 3-payment plans for Growth and Business tiers." },
          ].map((item) => (
            <Reveal key={item.q}>
              <div className="bg-background border border-border rounded-2xl p-6 h-full">
                <h3 className="font-heading font-black text-lg mb-2 text-primary">{item.q}</h3>
                <p className="text-sm text-foreground/75 leading-relaxed">{item.a}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default Pricing;
