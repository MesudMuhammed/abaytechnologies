import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RiskReversal from "@/components/RiskReversal";
import { industries } from "@/data/industries";
import { subCities } from "@/data/subCities";

const url = "https://abaytechnologies.vercel.app/industries";
const title = "Industry Website Design in Ethiopia — Hotels, Export, Manufacturing & More | Abay Technologies";
const description =
  "Websites built for specific Ethiopian industries: hotels, import/export, manufacturing, real estate, clinics, schools, construction and coffee. Pricing in Birr.";

const Industries = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    url,
    description,
    hasPart: industries.map((i) => ({
      "@type": "WebPage",
      name: i.headline,
      url: `https://abaytechnologies.vercel.app/industries/${i.slug}`,
    })),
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
        <meta property="og:url" content={url} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <main>
        <section className="pt-28 pb-14 bg-gradient-to-br from-primary/15 via-background to-background">
          <div className="container mx-auto px-4 max-w-5xl">
            <h1 className="font-heading text-4xl md:text-6xl font-black leading-[1.05] mb-5">
              Websites Built For <span className="text-gradient-orange">Your Industry</span>
            </h1>
            <p className="text-foreground/70 text-lg leading-relaxed max-w-3xl">
              A hotel needs bookings, an exporter needs credibility, a clinic needs appointments. We build each one
              differently — with the pages, forms and search terms that actually move your business in Ethiopia.
            </p>
          </div>
        </section>

        <section className="py-14">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {industries.map((i) => (
                <Link
                  key={i.slug}
                  to={`/industries/${i.slug}`}
                  className="bg-card border border-border rounded-2xl p-6 hover:border-primary hover:-translate-y-0.5 transition group"
                >
                  <h2 className="font-heading text-lg font-bold mb-2">{i.name}</h2>
                  <p className="text-foreground/60 text-sm leading-relaxed mb-4 line-clamp-3">{i.intro}</p>
                  <span className="inline-flex items-center gap-2 text-primary text-sm font-semibold">
                    See what we build <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <RiskReversal />

        <section className="py-14 bg-muted/30">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="font-heading text-2xl md:text-3xl font-extrabold mb-2">Areas We Serve in Addis Ababa</h2>
            <p className="text-foreground/60 mb-6 text-sm">We work with businesses across the city and the rest of Ethiopia.</p>
            <div className="flex flex-wrap gap-3">
              {subCities.map((c) => (
                <Link
                  key={c.slug}
                  to={`/locations/${c.slug}`}
                  className="inline-flex items-center gap-2 bg-card border border-border px-4 py-2 rounded-full text-sm font-medium hover:border-primary transition"
                >
                  <MapPin className="w-3.5 h-3.5 text-primary" /> {c.city}
                </Link>
              ))}
              <Link to="/locations/addis-ababa" className="inline-flex items-center gap-2 bg-card border border-border px-4 py-2 rounded-full text-sm font-medium hover:border-primary transition">
                <MapPin className="w-3.5 h-3.5 text-primary" /> Addis Ababa
              </Link>
              <Link to="/locations/ethiopia" className="inline-flex items-center gap-2 bg-card border border-border px-4 py-2 rounded-full text-sm font-medium hover:border-primary transition">
                <MapPin className="w-3.5 h-3.5 text-primary" /> Ethiopia
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Industries;
