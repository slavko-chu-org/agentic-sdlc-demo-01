---
name: browser-verification
description: Verify Tailspin Toys UI changes with localhost-only Playwright MCP and repeatable browser tests.
---

1. Read the issue acceptance criteria and existing `e2e-tests/` coverage.
2. Use Node from `.nvmrc`; run `npm ci` and
   `npx playwright install chromium` plus `npm run mcp:install` if
   dependencies/browsers are absent.
3. Start `npm run dev` in a dedicated terminal. Confirm http://localhost:4321
   responds. Use only this loopback origin; do not log in or reuse a personal
   browser/profile. Stop if navigation leaves loopback.
4. With the approved Playwright MCP tools, navigate, take an accessibility
   snapshot, and exercise the exact requested interaction. Verify keyboard
   access, expected result, empty/reset behavior, and a 390px mobile viewport.
   Capture a screenshot under gitignored `.playwright-mcp/` when useful.
   When specifying an output filename, include that directory explicitly,
   for example `.playwright-mcp/search-mobile.png`.
   Origin allowlists are defense-in-depth, not a security sandbox.
5. Add focused Playwright assertions in `e2e-tests/`; use roles/labels and
   auto-retrying assertions, not sleeps.
6. Stop the dev server before `npm run test:e2e`, which builds and starts its
   own localhost preview. Report MCP observations separately from test results.
7. Close the MCP browser and stop any server you started. Do not commit browser
   output, state, profiles or credentials. If MCP is unavailable, state that
   clearly; automated E2E is a fallback, not proof of an MCP session.
