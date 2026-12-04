import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCTA from "@/components/BlogCTA";
import { clusters, getClusterPosts } from "@/data/blogClusters";

const PillarWebDesignEthiopia = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Website Design in Ethiopia – Complete Guide (2025)",
    description:
      "The complete 2025 guide to website design in Ethiopia. Costs in Birr, agency comparisons, SEO, e-commerce, ERP & growth systems.",
    author: { "@type": "Organization", name: "Abay Technologies" },
    publisher: { "@type": "Organization", name: "Abay Technologies" },
    mainEntityOfPage: "https://abaytechnologies.vercel.app/guides/website-design-ethiopia",
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Helmet>
        <title>Website Design in Ethiopia — Complete 2025 Guide | Abay Technologies</title>
        <meta
          name="description"
          content="The complete 2025 guide to website design in Ethiopia. Real Birr pricing, agency comparisons, SEO, e-commerce & growth systems for Addis Ababa businesses."
        />
        <link rel="canonical" href="https://abaytechnologies.vercel.app/guides/website-design-ethiopia" />
        <meta property="og:title" content="Website Design in Ethiopia — Complete 2025 Guide" />
        <meta property="og:description" content="Costs in Birr, agency comparison, SEO, e-commerce, ERP — everything Ethiopian businesses need." />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* Hero */}
      <section className="pt-28 pb-12 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <p className="text-primary text-xs font-bold tracking-widest uppercase mb-3">
            Pillar Guide · 2025
          </p>
          <h1 className="font-heading text-3xl md:text-5xl font-black leading-tight mb-5">
            Website Design in Ethiopia —{" "}
            <span className="bg-primary text-primary-foreground px-2">Complete Guide</span> (2025)
          </h1>
          <p className="text-foreground/70 text-base md:text-lg leading-relaxed mb-6">
            Everything Ethiopian businesses need to know in 2025: real costs in Birr, how to choose an agency in Addis Ababa, SEO that ranks locally, e-commerce, ERP integration and the customer-acquisition systems that actually pay for themselves.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/pricing" className="bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-full hover:opacity-90 transition">
              See pricing in Birr
            </Link>
            <Link to="/services/web-design" className="border border-primary/40 text-foreground font-semibold px-6 py-3 rounded-full hover:bg-primary/10 transition">
              Explore our service
            </Link>
          </div>
        </div>
      </section>

      {/* Table of contents */}
      <section className="py-10">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-heading text-2xl font-bold mb-4">In this guide</h2>
          <ol className="grid md:grid-cols-2 gap-2 text-foreground/80 list-decimal list-inside">
            <li><a href="#cost" className="hover:text-primary">How much a website costs in Ethiopia</a></li>
            <li><a href="#agencies" className="hover:text-primary">Choosing a web design agency in Addis Ababa</a></li>
            <li><a href="#seo" className="hover:text-primary">SEO & local search in Ethiopia</a></li>
            <li><a href="#ecommerce" className="hover:text-primary">E-commerce & online stores</a></li>
            <li><a href="#mobile" className="hover:text-primary">Mobile-first design (70%+ of traffic)</a></li>
            <li><a href="#systems" className="hover:text-primary">Beyond websites: customer-acquisition systems</a></li>
          </ol>
        </div>
      </section>

      {/* Clusters */}
      {clusters.map((cluster, idx) => {
        const posts = getClusterPosts(cluster.id, 8);
        const anchor = cluster.id === "cost" ? "cost" : cluster.id === "service" ? "agencies" : "seo";
        return (
          <section key={cluster.id} id={anchor} className={idx % 2 === 0 ? "py-12" : "py-12 bg-card/30"}>
            <div className="container mx-auto px-4 max-w-4xl">
              <p className="text-primary text-xs font-bold tracking-widest uppercase mb-2">
                Cluster · {cluster.emoji} {cluster.title}
              </p>
              <h2 className="font-heading text-2xl md:text-3xl font-bold mb-3">
                {cluster.title}
              </h2>
              <p className="text-foreground/70 mb-6">{cluster.intent}</p>
              <ul className="space-y-2 mb-6">
                {posts.map((p) => (
                  <li key={p.id}>
                    <Link to={`/blog/${p.slug}`} className="text-foreground/90 hover:text-primary">
                      → {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to={cluster.ctaHref}
                className="inline-block bg-primary text-primary-foreground font-semibold px-5 py-2.5 rounded-full hover:opacity-90 transition text-sm"
              >
                {cluster.ctaLabel}
              </Link>
            </div>
          </section>
        );
      })}

      {/* Quick context sections for SEO */}
      <section id="ecommerce" className="py-12">
        <div className="container mx-auto px-4 max-w-4xl prose prose-invert">
          <h2>E-commerce in Ethiopia</h2>
          <p>
            Ethiopian e-commerce is growing alongside Telebirr and Chapa adoption. A modern online store needs mobile-first checkout, local payment gateways and Telegram order channels. Our clients in Addis Ababa typically launch a complete e-commerce site from 59,500 ETB, with the final cost depending on catalog size and integrations.
          </p>
          <p>
            <Link to="/pricing">→ See full pricing in Birr</Link>
          </p>
        </div>
      </section>

      <section id="mobile" className="py-12 bg-card/30">
        <div className="container mx-auto px-4 max-w-4xl prose prose-invert">
          <h2>Mobile-first is not optional in Ethiopia</h2>
          <p>
            Over 70% of Ethiopian internet traffic is mobile. Every website we build for businesses in Addis Ababa is engineered to load fast on 3G/4G, look perfect on small screens and convert visitors using thumb-friendly CTAs.
          </p>
          <p>
            <Link to="/services/web-design">→ Explore our web design service</Link>
          </p>
        </div>
      </section>

      <section id="systems" className="py-12">
        <div className="container mx-auto px-4 max-w-4xl prose prose-invert">
          <h2>Beyond websites: customer-acquisition systems</h2>
          <p>
            A website alone doesn't grow your business — a system does. We combine design, SEO, copy, ads and ERP automation into one engine that increases inquiries for Ethiopian businesses by improving conversion at every step.
          </p>
        </div>
      </section>

      <BlogCTA variant="pricing" className="container mx-auto px-4 max-w-4xl" />

      <Footer />
    </div>
  );
};

export default PillarWebDesignEthiopia;
