import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Dawit Bekele",
    role: "Owner, Habesha Cafe Addis",
    quote:
      "We got 17 new customer inquiries in the first 2 weeks after launch. Our phone hasn't stopped ringing. Mesud Technologies didn't just build a website — they built a lead machine.",
    result: "+17 leads in 2 weeks",
    avatar: "DB",
  },
  {
    name: "Selamawit Haile",
    role: "Director, Lighthouse Real Estate",
    quote:
      "Before Mesud Technologies we got maybe 2 property inquiries a month from the site. Now we get 8–12 per week. The redesign paid for itself in 30 days.",
    result: "6x more property inquiries",
    avatar: "SH",
  },
  {
    name: "Yonas Tadesse",
    role: "Founder, Gofer Coffee",
    quote:
      "They rebuilt our online store and our online orders went from 30/month to 500+/month. The team actually understood our business — not just design.",
    result: "500+ monthly orders",
    avatar: "YT",
  },
  {
    name: "Hanna Girma",
    role: "Marketing Lead, Danke Tour & Travel",
    quote:
      "Our organic traffic from Google grew 3x in 4 months. International bookings finally started coming through the website instead of just WhatsApp.",
    result: "3x organic traffic",
    avatar: "HG",
  },
  {
    name: "Mekonnen Alemu",
    role: "GM, South Gate Hotel Apartment",
    quote:
      "Direct bookings jumped 180% after the new site launched. We stopped paying high commissions on every booking. Best investment we made this year.",
    result: "+180% direct bookings",
    avatar: "MA",
  },
  {
    name: "Rahel Tesfaye",
    role: "Owner, Addis Crafts Boutique",
    quote:
      "I was skeptical about spending on a website. 6 weeks later we have a steady stream of orders from Addis and from Ethiopians abroad. Worth every birr.",
    result: "Steady weekly orders",
    avatar: "RT",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20" style={{ background: "linear-gradient(180deg, hsl(185 40% 14%) 0%, hsl(185 45% 10%) 100%)" }}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="inline-block bg-primary/15 text-primary text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-4">
            Real Results · Real Clients
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-4">
            What Our Clients <span className="text-gradient-orange">Actually Say</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            We don't just build websites. We help Ethiopian businesses turn visitors into paying customers — and these are their numbers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <article
              key={t.name}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col hover:border-primary/40 transition-colors"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-white/85 text-sm leading-relaxed mb-5 flex-1">"{t.quote}"</p>
              <div className="bg-primary/15 text-primary font-bold text-sm rounded-lg px-3 py-2 mb-5 inline-block w-fit">
                📈 {t.result}
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center text-white font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-white/50 text-xs">{t.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
