# Agentic SDLC demo: Tailspin Toys

A runnable, no-secrets game-catalog demo for **issue -> plan -> implementation ->
browser verification -> PR/CI -> human review**. Built with Astro/TypeScript,
Tailwind CSS, local SQLite/Drizzle, Vitest and Playwright. This is the JavaScript
ecosystem, not a plain-JavaScript project.

Derived from the MIT-licensed [github-samples/tailspin-toys](https://github.com/github-samples/tailspin-toys),
also used by [github-samples/copilot-workshops](https://github.com/github-samples/copilot-workshops).
The app and tests are retained; this copy replaces upstream workshop automation.
See [UPSTREAM.md](UPSTREAM.md) and [LICENSE](LICENSE).

## Run locally

Prerequisites: Git, **Node 24.23.0**, npm (bundled with Node), and a browser.
`nvm` is optional; if installed, `nvm install && nvm use` selects `.nvmrc`.
No account, API key, `.env`, external database, or container is needed for the app.

```bash
git clone https://github.com/slavko-chu-org/agentic-sdlc-demo.git
cd agentic-sdlc-demo
npm ci
npx playwright install chromium
npm run mcp:install
npm run dev
```

Open **http://localhost:4321**. On Linux, use
`npx playwright install --with-deps chromium` and
`npm run mcp:install -- --with-deps` for browser OS dependencies.
`mcp:install` installs the locked MCP package's Chromium revision, which may
differ from the test runner's. Both are cached outside the repository.

`predev` and `prebuild` migrate and seed gitignored `tailspin.db` from synthetic
`db/games.csv`. Ratings are deterministic; no live service is contacted.
System fonts keep rendering independent of external network resources.
The output is static HTML, not a functioning crowdfunding/payment service.

## Verify the baseline

Stop `npm run dev` first (Ctrl-C in its terminal). E2E always starts its own
production build/preview and fails rather than silently reusing port 4321.

```bash
npm run typecheck:all
npm run lint
npm run test:unit
npm run demo:validate
npm run test:e2e
```

E2E includes `npm run build`, game navigation and axe accessibility checks.
To inspect production output manually:

```bash
npm run build
npm run preview -- --host localhost
```

## Copilot demo kit

| File | Purpose |
|---|---|
| `.github/copilot-instructions.md` | Commands, architecture and safety boundaries |
| `.github/instructions/` | UI/browser and deterministic-data guidance |
| `.github/agents/` | Read-only planner/reviewer and scoped implementation agent |
| `.github/skills/` | Repeatable delivery and browser-verification workflows |
| `.vscode/mcp.json` | Editor-managed VS Code Playwright MCP configuration |
| `.mcp.json` | Current native Copilot harness MCP configuration |
| `playwright-mcp.config.json` | Headed, isolated local Chromium configuration |
| `.github/workflows/run-tests.yml` | Read-only, SHA-pinned Actions CI |
| `.github/workflows/copilot-setup-steps.yml` | Cloud-agent dependency/browser setup |

Use the [20-minute runbook](docs/demo-runbook.md), including exact prompts,
activation steps, time-box fallback and non-destructive rehearsal/reset guidance.
Open [demo issues](https://github.com/slavko-chu-org/agentic-sdlc-demo/issues)
are intentionally **not implemented** in the baseline.

**Committed is not enabled:** a Copilot entitlement, organization/repository
cloud-agent access, VS Code workspace/server trust and tool approvals remain
user-controlled. Editor MCP files do not configure GitHub cloud-agent MCP.
No agents have been assigned, PRs opened, deployment configured, paid services
provisioned, approvals weakened or automatic merge enabled.

## Layout

- `src/pages/`, `src/components/`, `src/styles/`: static Astro UI and Tailwind.
- `src/lib/`, `src/types/`: typed data helpers and models.
- `db/`: Drizzle schema/migrations, synthetic CSV and deterministic transforms.
- `e2e-tests/`: Chromium navigation and accessibility checks.
- `*.test.ts`: co-located Vitest tests with in-memory SQLite.

Seeding is idempotent by game title, not a CSV reconciliation. After editing
seed data, use a fresh clone for a clean baseline rather than deleting a user's
database. This is educational sample software, not production guidance.
