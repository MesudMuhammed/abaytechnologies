# Project Architecture Rules

- Keep the selective introduction in its own homepage section and client collage motion in semantic CSS with reduced-motion handling, so reference styling stays isolated and accessible.

- Render the service symbol collage with CDN asset pointers and CSS motion that respects reduced-motion preferences, so uploaded illustrations stay lightweight and accessible.
- Keep the core services introduction and five illustrated cards in one responsive grid, with section-specific semantic color tokens, so the reference layout adapts without duplicating content.

- Reuse ContactForm's portfolio variant and PortfolioCards on both portfolio surfaces so inquiries reach the existing admin inbox and the project presentation stays consistent.

- Keep all website package and calculator rates in `src/data/pricingData.ts` so every page uses one pricing source of truth.
- Reset page scroll centrally inside the router on pathname or query changes, with browser scroll restoration disabled, so navigation consistently opens at the top.
- Split secondary pages with React lazy imports, keeping the homepage eager, so visitors do not download unrelated pages on arrival.
- Use vite-imagetools for bundled image sizing and WebP conversion without cropping; prioritize only a page's primary image and lazy-load below-fold images.
- Load third-party chat after the initial page load with a short delay so it does not compete with primary content.- Keep all contact details (phones, email, WhatsApp) in `src/data/contact.ts` so every page uses one contact source of truth.
