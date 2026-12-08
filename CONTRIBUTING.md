# Contributing to the demo

This independently maintained MIT sample lives at
[slavko-chu-org/agentic-sdlc-demo](https://github.com/slavko-chu-org/agentic-sdlc-demo).
Send issues and explicitly requested PRs here, **not to the upstream workshop**.
Contributions use the [project license](LICENSE) and
[code of conduct](CODE_OF_CONDUCT.md).

Use Node 24.23.0 (`.nvmrc`), `npm ci`, `npx playwright install chromium` and
`npm run mcp:install`. See [README](README.md) for running the app and
[the runbook](docs/demo-runbook.md) for demo-specific workflows.

Work on one agreed issue per feature branch. Preserve unrelated user changes.
Reuse Astro components, typed injectable data helpers, synthetic CSV data and
the existing test suites. Keep UI accessible with semantic markup, labels,
keyboard support, visible focus and responsive dark-theme styles.

Stop manual app servers, then verify:

```bash
npm run typecheck:all
npm run lint
npm run test:unit
npm run demo:validate
npm run test:e2e
```

E2E builds and starts its own production preview. Add focused tests for changed
behavior, not unrelated coverage. Never commit secrets, databases, `.env` files,
browser profiles, auth state or generated browser evidence.

Review the diff before committing. Only push/open a PR when requested, against
this demo repository; use the PR template and link the issue. Record actual
test/browser evidence and remaining uncertainty. A human reviews before merge.
Do not deploy, assign Copilot, alter settings or enable automatic merge as an
implicit part of contribution.
