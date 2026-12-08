---
description: Accessible Astro UI and browser test conventions
applyTo: "src/**/*.astro,src/**/*.css,e2e-tests/**/*.ts"
---

- The site is statically prerendered. Use a small Astro client script only
  for genuine interactivity; do not introduce a frontend framework or API.
- Reuse Layout, PageHero, GameCard, Button and EmptyState where appropriate.
- Preserve the existing slate/blue dark theme and responsive grid.
- Associate inputs with visible labels; announce dynamic counts politely;
  preserve meaningful heading order and keyboard-visible focus.
- Add behavior-focused Playwright cases in `e2e-tests/`. Prefer roles and labels;
  use existing test IDs when semantic queries are ambiguous.
- Use web-first assertions, not sleeps. Cover the changed behavior and its
  empty/reset case where applicable. Keep existing navigation and axe checks.
- `npm run test:e2e` builds before serving; stop a manually running dev/preview
  server first so local checks cannot accidentally reuse stale content.
