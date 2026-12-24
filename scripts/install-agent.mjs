#!/usr/bin/env node
//talxis-frontend-agent: gives the project's coding agents the @talxis/frontend knowledge base
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const { values } = parseArgs({
    options: {
        'skill-dir': { type: 'string', default: '.claude/skills/talxis-frontend' },
        'no-skill': { type: 'boolean', default: false },
        'no-agents-md': { type: 'boolean', default: false },
        help: { type: 'boolean', short: 'h', default: false },
    },
});

if (values.help) {
    console.log(`Usage: talxis-frontend-agent [--skill-dir <dir>] [--no-skill] [--no-agents-md]

  Copies the knowledge base into <dir> (default .claude/skills/talxis-frontend) as an Agent Skill,
  and adds a section to AGENTS.md that points every other agent at it.`);
    process.exit(0);
}

const source = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../agent');
const project = process.cwd();
const BEGIN = '<!-- talxis-frontend:begin -->';
const END = '<!-- talxis-frontend:end -->';
const LEGACY_BLOCK = /<!-- base-controls:begin -->[\s\S]*?<!-- base-controls:end -->/;

if (!existsSync(path.join(source, 'SKILL.md'))) {
    console.error(`No knowledge base at ${source}.`);
    process.exit(1);
}

if (!values['no-skill']) {
    const target = path.resolve(project, values['skill-dir']);
    await rm(target, { recursive: true, force: true });
    await mkdir(target, { recursive: true });
    await cp(path.join(source, 'SKILL.md'), path.join(target, 'SKILL.md'));
    await cp(path.join(source, 'references'), path.join(target, 'references'), { recursive: true });
    console.log(`Skill written to ${path.relative(project, target)}`);
}

if (!values['no-agents-md']) {
    const agentsMd = path.join(project, 'AGENTS.md');
    const skillPath = values['no-skill'] ? 'node_modules/@talxis/frontend/agent' : values['skill-dir'];
    const section = `${BEGIN}
## @talxis/frontend

This project builds its UI from \`@talxis/frontend\`. Before you write or change a screen, a control or a script of a
TALXIS grid, read \`${skillPath}/references/talxis-frontend.md\` and the files it names for the task.
Use the library's controls and change them through their props, slots, hooks and modules; do not write a grid, form or
map of your own. Build what the library does not cover (navigation, page layout) from Fluent UI, as those files show.
Reading the package under \`node_modules/@talxis/\` is a last resort.
${END}`;
    const existing = (existsSync(agentsMd) ? await readFile(agentsMd, 'utf8') : '').replace(LEGACY_BLOCK, '').trimEnd();
    const block = new RegExp(`${BEGIN}[\\s\\S]*?${END}`);
    const next = block.test(existing) ? existing.replace(block, section) : `${existing.trimEnd()}${existing ? '\n\n' : ''}${section}\n`;
    await writeFile(agentsMd, next);
    console.log('AGENTS.md points at the knowledge base');
}
