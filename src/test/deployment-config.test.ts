import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const lock = JSON.parse(readFileSync("package-lock.json", "utf8"));

describe("Node deployment prerequisites", () => {
  it("keeps npm's locked dependencies synchronized with the manifest", () => {
    expect(lock.packages[""].dependencies).toEqual(pkg.dependencies);
    expect(lock.packages[""].devDependencies).toEqual(pkg.devDependencies);
  });

  it("runs lifecycle scripts with a declared TypeScript runner without Bun", () => {
    expect(pkg.devDependencies.tsx).toBeTruthy();
    expect(pkg.scripts.predev).toBe("npx --no-install tsx scripts/generate-sitemap.ts");
    expect(pkg.scripts.prebuild).toBe(
      "npx --no-install tsx scripts/generate-sitemap.ts && npx --no-install tsx scripts/update-prerender-routes.ts",
    );
  });

  it("gives Vercel a build that skips the browser prerender and serves every route", () => {
    const vercel = JSON.parse(readFileSync("vercel.json", "utf8"));
    expect(vercel.installCommand).toBe("npm ci");
    expect(vercel.buildCommand).toBe("npm run build:vercel");
    expect(vercel.outputDirectory).toBe("dist");
    expect(pkg.scripts["build:vercel"]).toContain("vite build");
    expect(pkg.scripts["build:vercel"]).not.toContain("react-snap");
    expect(pkg.scripts["prebuild:vercel"]).toBeUndefined();
    expect(pkg.scripts["postbuild:vercel"]).toBeUndefined();
    expect(vercel.rewrites).toContainEqual({ source: "/(.*)", destination: "/index.html" });
  });
});
