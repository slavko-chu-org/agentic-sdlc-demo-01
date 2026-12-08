import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';

const read = (path) => readFileSync(path, 'utf8');
const json = (path) => JSON.parse(read(path));
const frontmatter = (path) => {
    const match = read(path).match(/^---\r?\n([\s\S]*?)\r?\n---/);
    assert.ok(match, `${path}: missing YAML frontmatter`);
    return parse(match[1]);
};

const editorServer = json('.vscode/mcp.json').servers.playwright;
const nativeServer = json('.mcp.json').mcpServers.playwright;
assert.equal(editorServer.type, 'stdio');
assert.equal(nativeServer.type, 'stdio');
assert.deepEqual(editorServer.args, nativeServer.args);
assert.ok(editorServer.args.includes('--isolated'));
assert.ok(editorServer.args.includes('--block-service-workers'));
assert.ok(editorServer.args.includes('http://localhost:4321;http://127.0.0.1:4321'));
assert.equal(json('playwright-mcp.config.json').browser.browserName, 'chromium');
json('.devcontainer/devcontainer.json');
json('.vscode/settings.json');

const aliases = new Set(['read', 'search', 'edit', 'execute', 'playwright/*']);
for (const file of readdirSync('.github/agents')) {
    assert.match(file, /\.agent\.md$/);
    const agent = frontmatter(`.github/agents/${file}`);
    assert.equal(typeof agent.description, 'string');
    assert.ok(Array.isArray(agent.tools));
    for (const tool of agent.tools) assert.ok(aliases.has(tool), `Unknown tool: ${tool}`);
    if (file === 'planner.agent.md') assert.deepEqual(agent.tools, ['read', 'search']);
}
for (const folder of readdirSync('.github/skills')) {
    const skill = frontmatter(`.github/skills/${folder}/SKILL.md`);
    assert.equal(skill.name, folder);
    assert.match(skill.name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.equal(typeof skill.description, 'string');
}
for (const file of readdirSync('.github/instructions')) {
    const instructions = frontmatter(`.github/instructions/${file}`);
    assert.equal(typeof instructions.applyTo, 'string');
}

const workflowFiles = readdirSync('.github/workflows').sort();
assert.deepEqual(workflowFiles, ['copilot-setup-steps.yml', 'run-tests.yml']);
for (const file of workflowFiles) {
    const workflow = parse(read(`.github/workflows/${file}`));
    assert.deepEqual(workflow.permissions, { contents: 'read' });
    assert.ok(!workflow.on.schedule);
    for (const job of Object.values(workflow.jobs)) {
        for (const step of job.steps) {
            if (step.uses) assert.match(step.uses, /^actions\/[\w-]+@[0-9a-f]{40}$/);
        }
    }
    if (file === 'copilot-setup-steps.yml') {
        assert.deepEqual(Object.keys(workflow.jobs), ['copilot-setup-steps']);
    }
}
const manifest = json('package.json');
const lock = json('package-lock.json');
assert.equal(lock.packages[''].devDependencies['@playwright/mcp'],
    manifest.devDependencies['@playwright/mcp']);
for (const [name, dependency] of Object.entries(lock.packages)) {
    if (dependency.resolved) {
        assert.equal(new URL(dependency.resolved).origin, 'https://registry.npmjs.org',
            `Non-public npm origin: ${name}`);
    }
}
console.log('Demo JSON, YAML, customization structure, action pins and lockfile origins passed.');
