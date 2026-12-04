import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { CheckCircle2, MapPin, ArrowRight, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RiskReversal from "@/components/RiskReversal";
import Testimonials from "@/components/Testimonials";
import { PRIMARY_PHONE, TEL_E164 } from "@/data/contact";

export interface LocationPageProps {
  city: string;          // "Addis Ababa"
  region: string;        // "Ethiopia"
  slug: string;          // "addis-ababa"
  service?: string;      // default: "Website Design"
  intro: string;
  industries: string[];
  faqs: { q: string; a: string }[];
}

const LocationPage = ({ city, region, slug, service = "Website Design", intro, industries, faqs }: LocationPageProps) => {
  const title = `${service} ${city} — #1 Web Agency Building Customer Engines | Abay Technologies`;
  const description = `${service} in ${city}, ${region}. We build websites that bring local businesses real customers — leads, calls, and sales in 30–60 days. Real Birr pricing.`;
  const url = `https://abaytechnologies.vercel.app/locations/${slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `Abay Technologies — ${service} ${city}`,
    description,
    url,
    address: { "@type": "PostalAddress", addressLocality: city, addressCountry: region === "Ethiopia" ? "ET" : region },
    areaServed: city,
    priceRange: "ETB",
    telephone: TEL_E164,
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* Hero */}
      <section className="pt-28 pb-16 bg-gradient-to-br from-primary/15 via-background to-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="inline-flex items-center gap-2 bg-primary/15 text-primary text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-5">
            <MapPin className="w-3.5 h-3.5" /> Serving {city}, {region}
          </div>
          <h1 className="font-heading text-4xl md:text-6xl font-black leading-[1.05] mb-5">
            {service} in <span className="text-gradient-orange">{city}</span> That Brings You Customers
          </h1>
          <p className="text-foreground/70 text-lg leading-relaxed max-w-3xl mb-8">{intro}</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/pricing" className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold px-7 py-3.5 rounded-full hover:opacity-90 transition">
              See Pricing in Birr <ArrowRight className="w-4 h-4" />
            </Link>
            <a href={PRIMARY_PHONE.telHref} className="inline-flex items-center gap-2 border border-border bg-card font-semibold px-7 py-3.5 rounded-full hover:border-primary transition">
              <Phone className="w-4 h-4" /> {PRIMARY_PHONE.display}
            </a>
          </div>
        </div>
      </section>

      {/* Why local */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold mb-8">
            Why {city} Businesses Choose Abay Technologies
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              `On-the-ground understanding of the ${city} market and local buyer behavior`,
              `Pricing in Ethiopian Birr with transparent packages — no hidden USD invoices`,
              `Local SEO optimization to rank for "${service.toLowerCase()} ${city}" searches`,
              `Telebirr, CBE Birr & card payment integrations for Ethiopian customers`,
              `Direct support in Amharic and English — even on weekends`,
              `Built for slow connections — fast even on 3G across ${region}`,
            ].map((item) => (
              <div key={item} className="flex gap-3 bg-card border border-border rounded-xl p-5">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-foreground/80 text-sm leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold mb-3">
            Industries We Serve in {city}
          </h2>
          <p className="text-foreground/60 mb-8">From small cafés to enterprise hotels — we've built customer engines for them all.</p>
          <div className="flex flex-wrap gap-3">
            {industries.map((ind) => (
              <span key={ind} className="bg-card border border-border px-4 py-2 rounded-full text-sm font-medium hover:border-primary transition">
                {ind}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <RiskReversal />

      {/* FAQ */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold mb-8 text-center">
            Frequently Asked Questions — {city}
          </h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="bg-card border border-border rounded-xl p-5 group">
                <summary className="font-semibold cursor-pointer list-none flex justify-between items-center">
                  {f.q}
                  <span className="text-primary group-open:rotate-45 transition-transform text-2xl leading-none">+</span>
                </summary>
                <p className="text-foreground/70 mt-3 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-10 bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/20 rounded-2xl p-6 text-center">
            <p className="text-sm text-foreground/70 mb-3">Read more on the topic:</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/guides/website-design-ethiopia" className="text-primary font-semibold underline underline-offset-4">Website Design Ethiopia — Complete Guide</Link>
              <Link to="/pricing" className="text-primary font-semibold underline underline-offset-4">Pricing in Birr</Link>
              <Link to="/services/web-design" className="text-primary font-semibold underline underline-offset-4">Web Design Service</Link>
              <Link to="/services/seo" className="text-primary font-semibold underline underline-offset-4">SEO Service</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LocationPage;
