# Upstream attribution

This repository is a modified copy of
[github-samples/tailspin-toys](https://github.com/github-samples/tailspin-toys)
at commit `fb90ace408753e4bb3b4d70a85e8afb5f6de421c`.

The original MIT license and copyright notice are retained in [LICENSE](LICENSE).
Upstream application code, assets, synthetic catalog and test suites are reused.
This project is independently maintained under `slavko-chu-org`; it is not an
official GitHub product or a production crowdfunding service.

Demo-specific changes provide focused Copilot instructions, custom agents,
skills, locked Playwright MCP configuration, localhost defaults, CI, setup and
a presenter runbook. Remote Google Fonts were replaced with the existing system
font fallback so the app renders without external requests. Upstream issue bootstrap, scheduled triage, extension,
GitHub-app settings and automated dependency PR configuration were removed to
avoid surprise mutations or external integrations.
