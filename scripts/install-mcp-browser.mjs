import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { spawnSync } from 'node:child_process';

// MCP and the E2E runner can require different Chromium revisions.
const requireFromMcp = createRequire(import.meta.resolve('@playwright/mcp'));
const cli = join(dirname(requireFromMcp.resolve('playwright/package.json')), 'cli.js');
const result = spawnSync(process.execPath, [
    cli, 'install', ...process.argv.slice(2), 'chromium',
], { stdio: 'inherit' });
if (result.error) throw result.error;
process.exit(result.status ?? 1);
