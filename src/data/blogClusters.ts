// SEO content clusters — built from existing blog posts.
// Each cluster funnels readers toward a money page (pricing or services).
import { blogPosts, type BlogPost } from "./blogData";

export type Cluster = {
  id: "cost" | "service" | "education";
  emoji: string;
  title: string;
  intent: string;
  ctaLabel: string;
  ctaHref: string;
  match: (p: BlogPost) => boolean;
};

const has = (p: BlogPost, words: string[]) => {
  const hay = (p.title + " " + p.slug + " " + p.excerpt).toLowerCase();
  return words.some((w) => hay.includes(w));
};

export const clusters: Cluster[] = [
  {
    id: "cost",
    emoji: "💰",
    title: "Website Cost in Ethiopia",
    intent: "High-intent buyers comparing prices in Addis Ababa & Ethiopia.",
    ctaLabel: "See our website pricing in Birr →",
    ctaHref: "/pricing",
    match: (p) =>
      has(p, ["cost", "price", "pricing", "cheap", "budget", "affordable", "how much"]),
  },
  {
    id: "service",
    emoji: "🧲",
    title: "Web Design & Agency Services",
    intent: "Businesses comparing Ethiopian web design agencies.",
    ctaLabel: "Explore our web design service →",
    ctaHref: "/services/web-design",
    match: (p) =>
      ["Web Design", "Branding", "ERP", "E-Commerce"].includes(p.category) ||
      has(p, ["agency", "developer", "company", "service"]),
  },
  {
    id: "education",
    emoji: "📚",
    title: "SEO, Marketing & Growth Education",
    intent: "Traffic-driving guides on SEO, marketing & content.",
    ctaLabel: "Get a free growth consultation →",
    ctaHref: "/contact",
    match: (p) =>
      ["SEO", "Digital Marketing", "Social Media", "Content Marketing"].includes(p.category),
  },
];

export const getClusterFor = (p: BlogPost): Cluster => {
  return (
    clusters.find((c) => c.id === "cost" && c.match(p)) ??
    clusters.find((c) => c.match(p)) ??
    clusters[2]
  );
};

export const getClusterPosts = (id: Cluster["id"], limit = 6) => {
  const cluster = clusters.find((c) => c.id === id)!;
  return blogPosts.filter(cluster.match).slice(0, limit);
};
