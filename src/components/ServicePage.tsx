import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";

export interface ServicePageProps {
  seoTitle: string;
  seoDescription: string;
  canonical: string;
  eyebrow: string;
  heading: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  whyTitle: string;
  whyPoints: { title: string; desc: string }[];
  servicesTitle: string;
  serviceItems: { title: string; desc: string }[];
  galleryImage: string;
  galleryAlt: string;
}

const ServicePage = (p: ServicePageProps) => (
  <div className="min-h-screen bg-background text-foreground">
    <Navbar />
    <Helmet>
      <title>{p.seoTitle}</title>
      <meta name="description" content={p.seoDescription} />
      <link rel="canonical" href={p.canonical} />
    </Helmet>

    {/* Hero */}
    <section className="pt-28 pb-12 bg-gradient-to-br from-primary/20 via-background to-background">
      <div className="container mx-auto px-4 max-w-6xl grid md:grid-cols-2 gap-10 items-center">
        <Reveal>
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">
            {p.eyebrow}
          </span>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black mt-3 mb-6 leading-tight">
            {p.heading}
          </h1>
          <p className="text-foreground/70 text-lg mb-8">{p.intro}</p>
          <Link
            to="/contact"
            className="inline-block bg-primary text-primary-foreground font-bold px-8 py-4 rounded-full hover:opacity-90 transition"
          >
            Get a Quote
          </Link>
        </Reveal>
        <Reveal delay={0.15}>
          <img
            src={p.heroImage}
            alt={p.heroImageAlt}
            loading="lazy"
            className="w-full h-auto rounded-3xl shadow-2xl object-cover aspect-[4/3]"
          />
        </Reveal>
      </div>
    </section>

    {/* Why choose us */}
    <section className="py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <Reveal>
          <h2 className="font-heading text-3xl md:text-4xl font-black mb-12 text-center">
            {p.whyTitle}
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6">
          {p.whyPoints.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <div className="bg-card border border-border rounded-2xl p-6 h-full hover:shadow-lg transition">
                <h3 className="font-heading font-bold text-lg mb-2 text-primary">
                  {item.title}
                </h3>
                <p className="text-foreground/70 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="text-center mt-10">
            <Link
              to="/contact"
              className="inline-block border-2 border-primary text-primary font-bold px-8 py-4 rounded-full hover:bg-primary hover:text-primary-foreground transition"
            >
              Request a FREE Assessment
            </Link>
          </div>
        </Reveal>
      </div>
    </section>

    {/* Services list */}
    <section className="py-20 bg-card/50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <h2 className="font-heading text-3xl md:text-4xl font-black mb-8">
              {p.servicesTitle}
            </h2>
            <ul className="space-y-5">
              {p.serviceItems.map((s) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    ✓
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-lg mb-1">{s.title}</h3>
                    <p className="text-foreground/70 text-sm">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15}>
            <img
              src={p.galleryImage}
              alt={p.galleryAlt}
              loading="lazy"
              className="w-full h-auto rounded-3xl shadow-xl object-cover aspect-[4/3]"
            />
          </Reveal>
        </div>
      </div>
    </section>

    <CTASection />
    <Footer />
  </div>
);

export default ServicePage;
