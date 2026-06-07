import { ArrowRight, TrendingUp } from "lucide-react";

const cases = [
  {
    client: "Lighthouse Real Estate",
    industry: "Real Estate · Addis Ababa",
    before: "2 inquiries/month, no Google presence, 70% bounce rate",
    after: "40+ qualified property inquiries/month, ranking page 1 for 'apartment Addis Ababa'",
    metric: "+1,900%",
    metricLabel: "more inquiries",
    color: "from-orange-500 to-amber-500",
  },
  {
    client: "Gofer Coffee",
    industry: "E-commerce · Coffee",
    before: "WhatsApp-only orders, 30/month, no checkout",
    after: "Full e-commerce store with Telebirr & card checkout, 500+ orders/month",
    metric: "16x",
    metricLabel: "more orders",
    color: "from-amber-500 to-orange-600",
  },
  {
    client: "South Gate Hotel Apartment",
    industry: "Hospitality",
    before: "All bookings via Booking.com (15% commission), website didn't convert",
    after: "Direct booking engine on site, 180% more direct bookings, $0 commission",
    metric: "+180%",
    metricLabel: "direct bookings",
    color: "from-orange-600 to-red-500",
  },
];

const CaseStudies = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="inline-block bg-primary/15 text-primary text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-4">
            Before · After
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold mb-4">
            How We Turn Websites Into <span className="text-gradient-orange">Customer Engines</span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Real Ethiopian businesses. Real before-and-after numbers. This is what separates us from 90% of agencies.
          </p>
        </div>

        <div className="space-y-6 max-w-6xl mx-auto">
          {cases.map((c) => (
            <article
              key={c.client}
              className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/40 transition-colors"
            >
              <div className="grid md:grid-cols-[1fr_auto] gap-0">
                <div className="p-6 md:p-8">
                  <span className="text-xs text-primary font-bold uppercase tracking-wider">{c.industry}</span>
                  <h3 className="font-heading font-extrabold text-2xl mt-1 mb-5">{c.client}</h3>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-4">
                      <div className="text-xs font-bold text-destructive uppercase tracking-wider mb-2">❌ Before</div>
                      <p className="text-sm text-foreground/80 leading-relaxed">{c.before}</p>
                    </div>
                    <div className="bg-primary/10 border border-primary/30 rounded-xl p-4">
                      <div className="text-xs font-bold text-primary uppercase tracking-wider mb-2">✅ After Mesud Technologies</div>
                      <p className="text-sm text-foreground/80 leading-relaxed">{c.after}</p>
                    </div>
                  </div>
                </div>

                <div className={`bg-gradient-to-br ${c.color} p-8 md:p-10 flex flex-col items-center justify-center text-white md:min-w-[220px]`}>
                  <TrendingUp className="w-8 h-8 mb-2 opacity-90" />
                  <div className="text-4xl md:text-5xl font-heading font-black">{c.metric}</div>
                  <div className="text-sm font-semibold opacity-90 mt-1">{c.metricLabel}</div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="/project-request"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold px-8 py-4 rounded-full hover:opacity-90 transition"
          >
            I want results like this <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
