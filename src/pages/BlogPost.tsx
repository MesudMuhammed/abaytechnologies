import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCTA from "@/components/BlogCTA";
import { blogPosts } from "@/data/blogData";
import { getBlogContent } from "@/data/blogContent";
import { getClusterFor } from "@/data/blogClusters";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <div className="container mx-auto px-4 pt-32 pb-16 text-center">
          <h1 className="font-heading text-3xl font-bold mb-4">Post Not Found</h1>
          <p className="text-foreground/60 mb-6">The blog post you're looking for doesn't exist.</p>
          <Link to="/blog" className="text-primary font-semibold hover:underline">
            ← Back to Blog
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const rawContent = getBlogContent(post.slug);
  const cluster = getClusterFor(post);
  // Split content roughly in half at a paragraph boundary for mid-article CTA injection
  const splitMid = (html: string) => {
    const parts = html.split("</p>");
    if (parts.length < 4) return [html, ""];
    const mid = Math.floor(parts.length / 2);
    return [parts.slice(0, mid).join("</p>") + "</p>", parts.slice(mid).join("</p>")];
  };
  const [contentTop, contentBottom] = splitMid(rawContent);
  const ctaVariant: "pricing" | "service" | "consultation" =
    cluster.id === "cost" ? "pricing" : cluster.id === "service" ? "service" : "consultation";
  const relatedPosts = blogPosts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  // JSON-LD structured data for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Organization",
      name: "Abay Technologies",
      url: "https://abaytechnologies.vercel.app",
    },
    publisher: {
      "@type": "Organization",
      name: "Abay Technologies",
      logo: {
        "@type": "ImageObject",
        url: "https://abaytechnologies.vercel.app/logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://abaytechnologies.vercel.app/blog/${post.slug}`,
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <Helmet>
        <title>{post.title} | Abay Technologies Blog</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.image} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://abaytechnologies.vercel.app/blog/${post.slug}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.excerpt} />
        <link rel="canonical" href={`https://abaytechnologies.vercel.app/blog/${post.slug}`} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* Hero */}
      <section className="pt-24 pb-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link to="/blog" className="text-primary text-sm font-semibold hover:underline mb-4 inline-block">
            ← Back to Blog
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-primary text-xs font-semibold bg-primary/10 px-3 py-1 rounded-full">
              {post.category}
            </span>
            <span className="text-foreground/40 text-sm">{post.date}</span>
            <span className="text-foreground/40 text-sm">{post.readTime} read</span>
          </div>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black mb-6 leading-tight">
            {post.title}
          </h1>
          <p className="text-foreground/60 text-lg leading-relaxed mb-6">
            {post.excerpt}
          </p>
        </div>
      </section>

      {/* Featured Image */}
      <section className="pb-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-64 md:h-96 object-cover rounded-2xl"
          />
        </div>
      </section>

      {/* Content */}
      <article className="pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div
            className="prose prose-invert prose-lg prose-headings:font-heading prose-headings:font-bold prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-ul:list-disc prose-ol:list-decimal"
            dangerouslySetInnerHTML={{ __html: contentTop }}
          />
          <BlogCTA variant={ctaVariant} />
          {contentBottom && (
            <div
              className="prose prose-invert prose-lg prose-headings:font-heading prose-headings:font-bold prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-ul:list-disc prose-ol:list-decimal"
              dangerouslySetInnerHTML={{ __html: contentBottom }}
            />
          )}

          {/* Internal links block — service + pillar */}
          <aside className="not-prose mt-10 rounded-xl border border-border bg-card/60 p-5">
            <p className="font-heading font-bold mb-2">Keep reading</p>
            <ul className="space-y-1.5 text-sm">
              <li>📘 <Link to="/guides/website-design-ethiopia" className="text-primary hover:underline">Website Design in Ethiopia — Complete 2025 Guide</Link></li>
              <li>💰 <Link to="/pricing" className="text-primary hover:underline">See our website pricing in Birr</Link></li>
              <li>🧲 <Link to={cluster.ctaHref} className="text-primary hover:underline">{cluster.ctaLabel}</Link></li>
            </ul>
          </aside>
        </div>
      </article>

      {/* Author Box */}
      <section className="pb-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-card rounded-2xl p-6 flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl">
              W
            </div>
            <div>
              <p className="font-heading font-bold">Abay Technologies Team</p>
              <p className="text-foreground/60 text-sm">
                Expert web design, branding, and digital marketing agency based in Addis Ababa, Ethiopia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="pb-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="font-heading text-2xl font-bold mb-6">Related Articles</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.id}
                  to={`/blog/${rp.slug}`}
                  className="bg-card rounded-xl overflow-hidden hover:bg-card/80 transition group"
                >
                  <img
                    src={rp.image}
                    alt={rp.title}
                    loading="lazy"
                    className="w-full h-36 object-cover"
                  />
                  <div className="p-4">
                    <span className="text-primary text-xs font-semibold">{rp.category}</span>
                    <h3 className="font-heading font-bold text-sm mt-1 group-hover:text-primary transition-colors line-clamp-2">
                      {rp.title}
                    </h3>
                    <span className="text-foreground/40 text-xs mt-2 block">{rp.readTime} read</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default BlogPost;
