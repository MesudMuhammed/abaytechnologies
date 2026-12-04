import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { blogPosts, blogCategories } from "@/data/blogData";
import { clusters, getClusterPosts } from "@/data/blogClusters";
import heroBlog from "@/assets/hero-blog.jpg";

const POSTS_PER_PAGE = 10;

const Blog = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filtered = selectedCategory
    ? blogPosts.filter((p) => p.category === selectedCategory)
    : blogPosts;

  const totalPages = Math.ceil(filtered.length / POSTS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Digital Marketing & Web Design Blog Ethiopia | Abay Technologies"
        description="Guides, tutorials, and insights on web design, SEO, digital marketing, and ERP for Ethiopian businesses. Written by the Abay Technologies team."
        path="/blog"
        keywords="Ethiopia digital marketing blog, web design tips Ethiopia, SEO guide Addis Ababa"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Abay Technologies Blog",
          url: "https://abaytechnologies.vercel.app/blog",
          publisher: { "@type": "Organization", name: "Abay Technologies" },
        }}
      />
      <Navbar />

      {/* Hero */}
      <section
        className="relative pt-24 pb-16 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, hsl(185 45% 8%) 0%, hsl(185 40% 12%) 100%)",
        }}
      >
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="font-heading text-4xl md:text-5xl font-black mb-4">
              Abay Technologies{" "}
              <span className="bg-primary text-primary-foreground px-2 inline-block">
                Blog
              </span>
              .
            </h1>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              Welcome to the Abay Technologies blog page, your comprehensive resource for
              all things digital marketing and website security. Here you'll find
              valuable insights and expert advice on e-commerce trends, SEO
              strategies, website security best practices, and much more.
            </p>
            <a
              href="/"
              className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition"
            >
              Learn more about us
            </a>
          </div>
          <div className="flex justify-center">
            <img
              src={heroBlog}
              alt="Abay Technologies Blog"
              className="max-h-[350px] object-contain rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* Pillar guide banner */}
      <section className="py-8 bg-gradient-to-r from-primary/15 via-primary/5 to-transparent border-b border-border">
        <div className="container mx-auto px-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-primary text-xs font-bold tracking-widest uppercase mb-1">Pillar Guide</p>
            <h2 className="font-heading text-xl md:text-2xl font-bold">
              Website Design in Ethiopia — Complete 2025 Guide
            </h2>
            <p className="text-foreground/60 text-sm mt-1">Costs in Birr · Agency comparison · SEO · E-commerce · ERP</p>
          </div>
          <Link to="/guides/website-design-ethiopia" className="bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-full hover:opacity-90 transition whitespace-nowrap">
            Read the full guide →
          </Link>
        </div>
      </section>

      {/* Topic clusters */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-2">Browse by topic cluster</h2>
          <p className="text-foreground/60 mb-8 text-sm md:text-base">Three focused paths — find what you're actually searching for.</p>
          <div className="grid md:grid-cols-3 gap-5">
            {clusters.map((c) => {
              const posts = getClusterPosts(c.id, 3);
              return (
                <div key={c.id} className="bg-card rounded-2xl p-6 flex flex-col">
                  <div className="text-3xl mb-2">{c.emoji}</div>
                  <h3 className="font-heading font-bold text-lg mb-1">{c.title}</h3>
                  <p className="text-foreground/60 text-sm mb-4">{c.intent}</p>
                  <ul className="space-y-1.5 mb-4 flex-1">
                    {posts.map((p) => (
                      <li key={p.id}>
                        <Link to={`/blog/${p.slug}`} className="text-sm text-foreground/80 hover:text-primary line-clamp-1">
                          → {p.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link to={c.ctaHref} className="text-primary font-semibold text-sm hover:underline">
                    {c.ctaLabel}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Category filters */}
      <section className="py-6 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                setSelectedCategory(null);
                setCurrentPage(1);
              }}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                !selectedCategory
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-foreground/70 hover:bg-card/80"
              }`}
            >
              All ({blogPosts.length})
            </button>
            {blogCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setCurrentPage(1);
                }}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-foreground/70 hover:bg-card/80"
                }`}
              >
                {cat} ({blogPosts.filter((p) => p.category === cat).length})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog posts */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 space-y-6 max-w-4xl">
          {paginated.map((post) => (
            <Link key={post.id} to={`/blog/${post.slug}`}>
              <article className="bg-card rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-start hover:bg-card/80 transition cursor-pointer">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="w-full sm:w-32 h-24 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-primary text-xs font-semibold bg-primary/10 px-2 py-0.5 rounded">
                      {post.category}
                    </span>
                    <span className="text-foreground/40 text-xs">{post.date}</span>
                    <span className="text-foreground/40 text-xs">{post.readTime} read</span>
                  </div>
                  <h2 className="font-heading font-bold text-base md:text-lg mb-2">{post.title}</h2>
                  <p className="text-foreground/60 text-sm leading-relaxed">{post.excerpt}</p>
                  <span className="text-primary text-sm font-semibold mt-2 inline-block">Read More ➔</span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* Pagination */}
      {totalPages > 1 && (
        <section className="pb-16 bg-background">
          <div className="container mx-auto px-4 flex justify-center items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded text-sm font-medium bg-card text-foreground/70 hover:bg-card/80 disabled:opacity-30 transition"
            >
              ← Prev
            </button>
            {Array.from({ length: Math.min(totalPages, 10) }, (_, i) => {
              const page = i + 1;
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 rounded text-sm font-medium transition ${
                    currentPage === page
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-foreground/70 hover:bg-card/80"
                  }`}
                >
                  {page}
                </button>
              );
            })}
            {totalPages > 10 && <span className="text-foreground/40">...</span>}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 rounded text-sm font-medium bg-card text-foreground/70 hover:bg-card/80 disabled:opacity-30 transition"
            >
              Next →
            </button>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default Blog;
