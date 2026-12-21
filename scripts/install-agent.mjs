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
    await cp(path.join(source, 'levels'), path.join(target, 'levels'), { recursive: true });
    await cp(path.join(source, 'references'), path.join(target, 'references'), { recursive: true });
    console.log(`Skill written to ${path.relative(project, target)}`);
}

if (!values['no-agents-md']) {
    const agentsMd = path.join(project, 'AGENTS.md');
    const skillPath = values['no-skill'] ? 'node_modules/@talxis/frontend/agent' : values['skill-dir'];
    const section = `${BEGIN}
## @talxis/frontend

This project builds its Power Apps UI from \`@talxis/frontend\`. Before you write or change code that uses it, read
\`${skillPath}/SKILL.md\`, find the task's level there (a React app, a code app, a PCF, or setting up and scripting a PCF),
and read the level file and the reference files it points to. Use the library's controls and their
extension points (props, \`components\` slots, hooks, modules) instead of writing your own grids, forms or maps.
Wrap the app once in \`App\` from the package instead of assembling its providers by hand; in a PCF, its entry does it.
For custom UI, call a slot's exported default with changed props or wrap it, and build new pieces from the
control's own parts (such as \`Grid.Cell.*\`), never from raw markup.
Totals, counts and subtotals of a list come from the grid's aggregation and grouping, not from summaries computed above it.
Build what the library does not cover (header, layout) from Fluent UI v8 and its design rules; the navigation alone is Fluent v9's NavDrawer.
The skill is the documentation: reading the package's files under \`node_modules/@talxis/\` is a last resort.
${END}`;
    const existing = (existsSync(agentsMd) ? await readFile(agentsMd, 'utf8') : '').replace(LEGACY_BLOCK, '').trimEnd();
    const block = new RegExp(`${BEGIN}[\\s\\S]*?${END}`);
    const next = block.test(existing) ? existing.replace(block, section) : `${existing.trimEnd()}${existing ? '\n\n' : ''}${section}\n`;
    await writeFile(agentsMd, next);
    console.log('AGENTS.md points at the knowledge base');
}
