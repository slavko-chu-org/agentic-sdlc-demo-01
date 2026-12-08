---
name: demo-change-delivery
description: Deliver one scoped Tailspin Toys demo issue from acceptance criteria through tests and a human-review handoff.
---

1. Read the assigned issue, `.github/copilot-instructions.md`, matching scoped
   instructions and relevant code/tests. Do not implement other demo tasks.
2. Give a brief file-level plan and identify observable acceptance checks.
   If asked only to plan, stop without edits.
3. On the user's feature branch, make the smallest accessible change using
   existing Astro components and typed helpers. Keep synthetic data and avoid
   dependencies unless necessary.
4. Add focused tests for the changed behavior. Run `npm run typecheck:all`,
   `npm run lint`, `npm run test:unit`, `npm run demo:validate` and
   `npm run test:e2e`. The last command builds and starts its own server;
   stop manual servers first. Use browser-verification for UI work.
5. Review the diff for scope, accidental secrets, generated files and browser
   state. Report actual results, not assumed success.
6. Only when explicitly asked, commit/push and open a PR against this demo
   repository, link the issue, and summarize the change and verification.
   Never target the upstream sample. Do not merge or bypass human review.
