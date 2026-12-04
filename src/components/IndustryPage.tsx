import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight, CheckCircle2, Factory, Phone, XCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RiskReversal from "@/components/RiskReversal";
import Testimonials from "@/components/Testimonials";
import type { Industry } from "@/data/industries";
import { industries } from "@/data/industries";
import { PRIMARY_PHONE, TEL_E164 } from "@/data/contact";

const IndustryPage = ({ industry }: { industry: Industry }) => {
  const title = `${industry.headline} | Abay Technologies`;
  const description = `${industry.name} websites built to win customers in Ethiopia. Conversion-focused design, local SEO and pricing in Birr from Abay Technologies, Addis Ababa.`;
  const url = `https://abaytechnologies.vercel.app/industries/${industry.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: industry.headline,
      serviceType: industry.keyword,
      description,
      url,
      areaServed: [
        { "@type": "Country", name: "Ethiopia" },
        { "@type": "City", name: "Addis Ababa" },
      ],
      provider: {
        "@type": "Organization",
        name: "Abay Technologies",
        url: "https://abaytechnologies.vercel.app/",
        telephone: TEL_E164,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: industry.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://abaytechnologies.vercel.app/" },
        { "@type": "ListItem", position: 2, name: "Industries", item: "https://abaytechnologies.vercel.app/industries" },
        { "@type": "ListItem", position: 3, name: industry.name, item: url },
      ],
    },
  ];

  const others = industries.filter((i) => i.slug !== industry.slug).slice(0, 4);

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
            <nav aria-label="Breadcrumb" className="text-xs text-foreground/50 mb-5">
              <Link to="/" className="hover:text-primary">Home</Link> <span className="mx-1">/</span>
              <Link to="/industries" className="hover:text-primary">Industries</Link> <span className="mx-1">/</span>
              <span className="text-foreground/70">{industry.name}</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-primary/15 text-primary text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-5">
              <Factory className="w-3.5 h-3.5" /> {industry.name}
            </div>
            <h1 className="font-heading text-4xl md:text-6xl font-black leading-[1.05] mb-5">
              {industry.headline.split(" in ")[0]}{" "}
              <span className="text-gradient-orange">in {industry.headline.split(" in ").slice(1).join(" in ")}</span>
            </h1>
            <p className="text-foreground/70 text-lg leading-relaxed max-w-3xl mb-8">{industry.intro}</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/project-request" className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold px-7 py-3.5 rounded-full hover:opacity-90 transition">
                Start My Project <ArrowRight className="w-4 h-4" />
              </Link>
              <a href={PRIMARY_PHONE.telHref} className="inline-flex items-center gap-2 border border-border bg-card font-semibold px-7 py-3.5 rounded-full hover:border-primary transition">
                <Phone className="w-4 h-4" /> {PRIMARY_PHONE.display}
              </a>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 max-w-5xl grid lg:grid-cols-2 gap-10">
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-extrabold mb-6">
                What usually goes wrong
              </h2>
              <ul className="space-y-4">
                {industry.problems.map((p) => (
                  <li key={p} className="flex gap-3 bg-card border border-border rounded-xl p-4">
                    <XCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                    <span className="text-foreground/75 text-sm leading-relaxed">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-extrabold mb-6">
                What we build instead
              </h2>
              <ul className="space-y-4">
                {industry.deliverables.map((d) => (
                  <li key={d} className="flex gap-3 bg-card border border-border rounded-xl p-4">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground/75 text-sm leading-relaxed">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Testimonials />
        <RiskReversal />

        <section className="py-16">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold mb-8 text-center">
              {industry.name} — Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {industry.faqs.map((f) => (
                <details key={f.q} className="bg-card border border-border rounded-xl p-5 group">
                  <summary className="font-semibold cursor-pointer list-none flex justify-between items-center gap-4">
                    {f.q}
                    <span className="text-primary group-open:rotate-45 transition-transform text-2xl leading-none">+</span>
                  </summary>
                  <p className="text-foreground/70 mt-3 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>

            <div className="mt-10 bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/20 rounded-2xl p-6 text-center">
              <p className="text-sm text-foreground/70 mb-3">Keep reading:</p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link to="/pricing" className="text-primary font-semibold underline underline-offset-4">Pricing in Birr</Link>
                <Link to="/services/web-design" className="text-primary font-semibold underline underline-offset-4">Web Design Service</Link>
                <Link to="/services/seo" className="text-primary font-semibold underline underline-offset-4">SEO Service</Link>
                <Link to="/guides/website-design-ethiopia" className="text-primary font-semibold underline underline-offset-4">Website Design Ethiopia Guide</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 bg-muted/30">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="font-heading text-2xl font-extrabold mb-6">Other industries we build for</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {others.map((o) => (
                <Link key={o.slug} to={`/industries/${o.slug}`} className="bg-card border border-border rounded-xl p-5 hover:border-primary transition">
                  <div className="font-semibold mb-1">{o.name}</div>
                  <div className="text-xs text-foreground/60">{o.keyword}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default IndustryPage;
