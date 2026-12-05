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
});