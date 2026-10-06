# Project Architecture Rules

- Keep all website package and calculator rates in `src/data/pricingData.ts` so every page uses one pricing source of truth.
- Reset page scroll centrally inside the router on pathname or query changes, with browser scroll restoration disabled, so navigation consistently opens at the top.