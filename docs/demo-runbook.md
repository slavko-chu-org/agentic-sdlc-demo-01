# A 20-minute agentic SDLC demo

**Timing:** 9:30 presentation (existing slides, unchanged) + 10:30 live demo.
No deployment/operate stage is live. CI validates a static app; deployment,
production monitoring and organization integrations are discussion-only.

## Before the session

1. Follow README installation and verification from a fresh clone. Use Node
   24.23.0 and `npm ci`; run both browser installers. Rehearse the prompts once.
   Budget downloads, dependency install and browser startup outside the slot.
2. Open the repo in VS Code with Copilot access. Review workspace trust,
   `.github/` customizations and the MCP launch command before approving.
   Keep tool permissions explicit; do not turn on blanket auto-approval.
3. Use **MCP: List Servers** or **Chat: Open Customizations > MCP Servers**.
   Start `playwright` for the intended session; approve its launch/tools only
   after review. Confirm it appears in the chat tool picker.
   The npm-locked official `@playwright/mcp` binary opens visible Chromium.
4. VS Code versions/harnesses differ: `.vscode/mcp.json` uses the documented
   editor-managed `servers` schema. The current native Copilot harness reads
   workspace `.mcp.json` using `mcpServers`. Both launch the same command;
   use one effective server, not duplicates. If workspace-root setup is not
   offered, add the same local command through the MCP customization UI.
   Verify a real tool call rather than assuming a discovered file is active.
5. In GitHub settings, verify your Copilot subscription/seat and organization
   policy permit cloud-agent use for this repo. Repository **Settings >
   Copilot > cloud/coding agent** controls access and optional MCP configuration
   (labels can vary). Committing editor files does not enable cloud MCP.
   GitHub documents a built-in localhost-only Playwright server; confirm actual
   tool availability in the session. Do not copy editor `servers` JSON into
   GitHub repository MCP settings, which use their own `mcpServers` schema.
6. `.github/workflows/copilot-setup-steps.yml` installs Node, locked dependencies
   and test Chromium, seeds SQLite and executes unit tests. It must be on the
   default branch. The workflow can be manually dispatched to verify setup;
   it does not activate a Copilot entitlement or prove an agent ran.
   No secrets are required. Keep default firewall and approval controls.
7. Check the latest **CI** and **Copilot Setup Steps** Actions runs are green.
   Open the two issue tabs, Actions, and a terminal before presenting.
   Do not assign the cloud task until you intentionally start that demo.

The optional devcontainer installs dependencies and test Chromium. It does not
activate Codespaces or start paid compute. A visible MCP browser needs a desktop
display; use local VS Code for the headed part, or explicitly use headless
verification in a remote environment without claiming it was visible.

## Live sequence (10:30)

| Live time | Action and evidence |
|---|---|
| 0:00-1:00 | Show running baseline, open issue 1 and inspect acceptance criteria. Start issue 2 in the cloud only if access is available and the presenter chooses it. |
| 1:00-2:00 | Select **Demo planner**; request a read-only plan for issue 1. Show scoped tool list and one instruction/skill, not every file. |
| 2:00-5:30 | Create a fresh feature branch, select **Demo builder**, implement issue 1. Show focused diff/test additions. |
| 5:30-7:30 | Use approved Playwright MCP to visibly exercise search, empty state, reset, keyboard and mobile behavior. |
| 7:30-9:00 | Stop dev server, run checks/E2E; explicitly request commit/push/PR only after reviewing the diff. Show CI evidence. |
| 9:00-10:30 | Inspect cloud-task progress or its PR if ready. Human reviews scope, browser evidence and CI. Do not merge on stage. |

Start the app in its own terminal:

```bash
npm run dev
```

In another terminal, before implementation (replace suffix each rehearsal):

```bash
git status --short
git switch -c demo/catalog-search-rehearsal-01
```

If there are uncommitted changes, stop and preserve/review them first. Never
reset, clean, stash or overwrite another person's work to fit the demo.

### Copyable prompts

**Plan, using Demo planner:**

```text
Read issue #1 in slavko-chu-org/agentic-sdlc-demo and the repository guidance.
Do not edit files or run commands. Give a short file-level plan and map each
acceptance criterion to browser evidence and focused tests. Do not implement #2.
```

**Implement locally, using Demo builder:**

```text
Implement issue #1 on my current feature branch following the accepted plan.
Use demo-change-delivery and browser-verification. Preserve the static Astro
architecture, deterministic catalog, dark theme and existing navigation.
Add focused tests. Do not implement #2, commit, push or open a PR yet.
Report actual checks and any remaining uncertainty.
```

**Visible browser verification:**

```text
Use the approved Playwright MCP tools on http://localhost:4321 only.
Show the browser and verify issue #1 acceptance criteria: matching titles,
case/whitespace handling, result count, no-match message, Clear restoring all
games, keyboard operation and a 390px mobile viewport. Take a screenshot.
Do not log in, follow external links or reuse personal browser state.
Report what you actually observed separately from automated test results.
```

**After reviewing the diff and stopping the dev server:**

```text
Run typecheck:all, lint, test:unit, demo:validate and test:e2e. Fix failures
caused by this change. Review the diff for secrets/generated files and scope.
If all pass, commit and push this feature branch and open a PR against
slavko-chu-org/agentic-sdlc-demo main, linking #1 and recording actual evidence.
Do not target upstream, merge, or enable auto-merge.
```

**Independent cloud task (only when the presenter chooses to delegate):**

```text
Implement issue #2 only in slavko-chu-org/agentic-sdlc-demo. Follow repository
instructions, add focused tests, run the documented checks and prepare a PR
for human review. Keep it independent of #1; do not edit the home page.
Do not deploy, merge or weaken approvals. Report exact validation results.
```

Use the GitHub issue's supported **Assign to Copilot** / agent action if your
account exposes it. That is a deliberate user action, not something the
committed setup performs. Starting a task and seeing progress is valid evidence;
it is not evidence that the final PR is ready.

**Review:**

```text
Review the PR diff against its linked issue. Use the read-only Demo planner
for a code-only review; check Actions/browser evidence separately as a human.
Identify concrete correctness/accessibility regressions with file references,
missing acceptance evidence and any excess scope. Do not edit or merge.
```

## Honest time-box fallback

If local implementation exceeds 5:30, stop adding scope and show the plan,
current diff and existing baseline browser/CI. Do not claim incomplete search
works. If cloud PR generation exceeds the slot, show its real status, then
review the local branch/PR and baseline CI. A previously rehearsed feature
branch may be shown only when explicitly labeled **prepared before the demo**.
If CI is queued, show the actual pending state and local results; never call
them a passing remote run. No prepared feature implementation is included in
this baseline.

If MCP launch/tool approval is unavailable, state that visible MCP verification
is unavailable. Use `npm run test:e2e -- --headed` on a desktop as a labeled
**automated browser fallback**, not as evidence that MCP was connected.

## Rehearse and reset without losing changes

Use a **new clone in a new directory** and a uniquely named feature branch per
rehearsal. Keep completed rehearsals/PRs for reference; do not force-push,
delete branches, reset, clean or erase databases to prepare the next one.
The seed is deterministic on a fresh database. Seed-by-title is idempotent, not
a reconciliation when CSV rows change. A fresh clone is the safe reset.

```bash
git clone https://github.com/slavko-chu-org/agentic-sdlc-demo.git agentic-sdlc-demo-rehearsal-02
cd agentic-sdlc-demo-rehearsal-02
npm ci
npx playwright install chromium
npm run mcp:install
git switch -c demo/catalog-search-rehearsal-02
npm run dev
```

Keep issues 1 and 2 open until you intentionally deliver their feature changes.
If an accepted demo PR later closes an issue, use a fresh issue with the same
criteria for subsequent rehearsals. Do not reopen or undo completed user work
automatically. Close the MCP browser and stop only servers you started.

## Configuration references

Reviewed against official documentation when preparing this repository:

- [Custom-agent frontmatter and tool aliases](https://docs.github.com/en/copilot/reference/custom-agents-configuration)
- [Repository agent skills](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)
- [Repository and path-specific instructions](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions)
- [VS Code MCP schemas and compatibility](https://code.visualstudio.com/docs/agents/reference/mcp-configuration)
- [Official Playwright MCP options/config](https://github.com/microsoft/playwright-mcp)
- [Cloud-agent setup workflow](https://docs.github.com/en/copilot/how-tos/agents/copilot-coding-agent/customizing-the-development-environment-for-copilot-coding-agent)

The Playwright origin allowlist is defense-in-depth, not a security boundary
(redirects are not covered). Use only synthetic localhost content, an isolated
profile and explicit permissions. Never grant unrestricted file access, attach
a personal browser session or save authentication state for this demo.
