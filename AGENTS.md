# Project Architecture Rules

- Keep npm and Bun lockfiles synchronized with package.json, and run lifecycle TypeScript scripts with the declared tsx dependency through npx --no-install, so Node-only deployments require no Bun or implicit downloads.

- Use standard Playwright exports and configuration for browser tests, so the test setup works outside the editor platform.
- Keep public canonical and structured-data URLs aligned with the agency deployment and omit platform-hosted default social images, so search metadata is independent of the editor host.

- Keep `.env.example` limited to blank public frontend configuration fields, so external deployments have a setup template without sharing credentials; Lovable manages `.env` tracking and `.gitignore`.

- Keep the selective introduction in its own homepage section and client collage motion in semantic CSS with reduced-motion handling, so reference styling stays isolated and accessible.

- Bundle site images as local files in src/assets imported directly (no .asset.json pointers), because the site is also deployed outside Lovable (Vercel) where /__l5e asset URLs 404; animate the service symbol collage with CSS that respects reduced-motion.
- Keep the core services heading above the introduction-and-card grid, with section-specific semantic tokens and a desktop card offset, so long heading words never collide with the cards.

- Reuse ContactForm's portfolio variant and PortfolioCards on both portfolio surfaces so inquiries reach the existing admin inbox and the project presentation stays consistent.

- Keep all website package and calculator rates in `src/data/pricingData.ts` so every page uses one pricing source of truth.
- Reset page scroll centrally inside the router on pathname or query changes, with browser scroll restoration disabled, so navigation consistently opens at the top.
- Split secondary pages with React lazy imports, keeping the homepage eager, so visitors do not download unrelated pages on arrival.
- Use vite-imagetools for bundled image sizing and WebP conversion without cropping; prioritize only a page's primary image and lazy-load below-fold images.
- Load third-party chat after the initial page load with a short delay so it does not compete with primary content.- Keep all contact details (phones, email, WhatsApp) in `src/data/contact.ts` so every page uses one contact source of truth.
- Deploy to Vercel through `vercel.json` with `npm ci`, the `build:vercel` script (no headless-browser prerender) and a single-page rewrite, so pushes to GitHub build reliably and deep links open.
