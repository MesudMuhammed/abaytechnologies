// Keeps package.json -> reactSnap.include in sync with .sitemap/sitemap.xml,
// so every indexable route (including all blog posts) is prerendered to static HTML.
// Runs after generate-sitemap.ts in the prebuild step.

import { readFileSync, writeFileSync } from "fs";
import { resolve } from "path";

// Hard cap so the published build can never blow past hosting file limits.
const MAX_PRERENDER_PAGES = Number(process.env.MAX_PRERENDER_PAGES ?? 400);

// Routes not in the sitemap (noindex) that still benefit from static HTML.
const EXTRA_ROUTES = ["/success", "/thank-you", "/401", "/403", "/500", "/503", "/404"];

const sitemap = readFileSync(resolve(".sitemap/sitemap.xml"), "utf-8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const paths = locs
  .map((url) => {
    try {
      return new URL(url).pathname;
    } catch {
      return null;
    }
  })
  .filter((p): p is string => Boolean(p));

const include = [...new Set([...paths, ...EXTRA_ROUTES])].slice(0, MAX_PRERENDER_PAGES);

const pkgPath = resolve("package.json");
const pkg = JSON.parse(readFileSync(pkgPath, "utf-8"));
pkg.reactSnap = { ...pkg.reactSnap, include };
writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);

console.log(`reactSnap.include updated (${include.length} routes prerendered)`);
