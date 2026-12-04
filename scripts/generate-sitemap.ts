// Generates .sitemap/sitemap.xml before dev and build.
// Includes every public static route plus all blog posts from src/data/blogData.ts.

import { writeFileSync, readFileSync } from "fs";
import { resolve } from "path";

const BASE_URL = "https://abaytechnologies.vercel.app";
// Unguessable public filename: submit this path in Google Search Console.
const PUBLIC_SITEMAP_FILE = "sitemap-9f4c2ab7e1.xml";


interface Entry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
  lastmod?: string;
}

const staticEntries: Entry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/services", changefreq: "monthly", priority: "0.9" },
  { path: "/services/seo", changefreq: "monthly", priority: "0.9" },
  { path: "/services/copywriting", changefreq: "monthly", priority: "0.8" },
  { path: "/services/branding", changefreq: "monthly", priority: "0.8" },
  { path: "/services/web-design", changefreq: "monthly", priority: "0.9" },
  { path: "/services/digital-marketing", changefreq: "monthly", priority: "0.9" },
  { path: "/services/website-management", changefreq: "monthly", priority: "0.8" },
  { path: "/services/erp", changefreq: "monthly", priority: "0.8" },
  { path: "/portfolio", changefreq: "monthly", priority: "0.8" },
  { path: "/pricing", changefreq: "monthly", priority: "0.8" },
  { path: "/blog", changefreq: "weekly", priority: "0.9" },
  { path: "/guides/website-design-ethiopia", changefreq: "monthly", priority: "0.95" },
  { path: "/locations/addis-ababa", changefreq: "monthly", priority: "0.9" },
  { path: "/locations/ethiopia", changefreq: "monthly", priority: "0.9" },
  { path: "/locations/web-developer-ethiopia", changefreq: "monthly", priority: "0.85" },
  { path: "/locations/bole", changefreq: "monthly", priority: "0.8" },
  { path: "/locations/kazanchis", changefreq: "monthly", priority: "0.8" },
  { path: "/locations/piassa", changefreq: "monthly", priority: "0.8" },
  { path: "/locations/kirkos", changefreq: "monthly", priority: "0.8" },
  { path: "/locations/megenagna", changefreq: "monthly", priority: "0.8" },
  { path: "/locations/cmc", changefreq: "monthly", priority: "0.8" },
  { path: "/industries", changefreq: "monthly", priority: "0.9" },
  { path: "/industries/hotels", changefreq: "monthly", priority: "0.85" },
  { path: "/industries/import-export", changefreq: "monthly", priority: "0.85" },
  { path: "/industries/manufacturing", changefreq: "monthly", priority: "0.85" },
  { path: "/industries/real-estate", changefreq: "monthly", priority: "0.85" },
  { path: "/industries/healthcare", changefreq: "monthly", priority: "0.85" },
  { path: "/industries/education", changefreq: "monthly", priority: "0.85" },
  { path: "/industries/construction", changefreq: "monthly", priority: "0.85" },
  { path: "/industries/coffee-agriculture", changefreq: "monthly", priority: "0.85" },
  { path: "/careers", changefreq: "monthly", priority: "0.6" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },
  { path: "/project-request", changefreq: "monthly", priority: "0.7" },
  { path: "/success", changefreq: "monthly", priority: "0.8" },
  { path: "/privacy-policy", changefreq: "yearly", priority: "0.2" },
];

// Extract blog slugs from data file with a regex — avoids importing TS/asset modules.
function readBlogSlugs(): { slug: string; date?: string }[] {
  const src = readFileSync(resolve("src/data/blogData.ts"), "utf-8");
  const slugRe = /slug:\s*"([^"]+)"[^}]*?date:\s*"([^"]+)"/g;
  const entries: { slug: string; date?: string }[] = [];
  let m: RegExpExecArray | null;
  while ((m = slugRe.exec(src)) !== null) {
    entries.push({ slug: m[1], date: m[2] });
  }
  return entries;
}

const blogEntries: Entry[] = readBlogSlugs().map(({ slug, date }) => ({
  path: `/blog/${slug}`,
  changefreq: "monthly",
  priority: "0.7",
  lastmod: date,
}));

const entries = [...staticEntries, ...blogEntries];

function toXml(entries: Entry[]) {
  const urls = entries.map((e) =>
    [
      "  <url>",
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      "  </url>",
    ]
      .filter(Boolean)
      .join("\n"),
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
  ].join("\n");
}

const xml = toXml(entries);

// Private copy: used by the prerender step only, never served.
writeFileSync(resolve(".sitemap/sitemap.xml"), xml);

// Public copy under an unguessable filename: crawlers can fetch it once it is
// submitted in Search Console, but /sitemap.xml stays a 404 for visitors.
writeFileSync(resolve(`public/${PUBLIC_SITEMAP_FILE}`), xml);

console.log(`sitemap written (${entries.length} entries) -> public/${PUBLIC_SITEMAP_FILE}`);

