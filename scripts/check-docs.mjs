import fs from 'fs';
import path from 'path';
import { globSync } from 'glob';

const STORYBOOK = path.resolve('storybook');
const DEMOS = path.join(STORYBOOK, 'src/demos');
const PAGES = path.join(STORYBOOK, 'src/pages');
const AGENT = path.resolve('agent');

const problems = [];
const report = (where, message) => problems.push(`${where}: ${message}`);
const read = (file) => fs.readFileSync(file, 'utf8');

const catalog = read(path.join(DEMOS, 'catalog.ts'));
const definitions = [...catalog.matchAll(/define\(\{\s*group: '([^']+)',\s*title: '((?:[^'\\]|\\.)*)',[\s\S]*?\n {4}\}\)/g)].map(([source, group, title]) => ({
    group,
    title: title.replace(/\\'/g, "'"),
    files: source.match(/loadFiles\('([^']+)'(?:, '([^']+)')?\)/),
    knowledge: source.match(/knowledge: \[([^\]]*)\]/)?.[1].match(/'([^']+)'/g)?.map(topic => topic.slice(1, -1)) ?? [],
}));

if (definitions.length === 0) {
    report('catalog.ts', 'no demo definitions found');
}

const topics = new Set(globSync(`${AGENT}/references/*.md`).map(file => path.basename(file, '.md')));

for (const demo of definitions) {
    const where = `demo "${demo.title}"`;
    if (!demo.files) {
        report(where, 'has no loadFiles(...)');
        continue;
    }
    const [, folder, base] = demo.files;
    const orderFile = path.join(DEMOS, folder, 'order.json');
    if (!fs.existsSync(orderFile)) {
        report(where, `${path.relative(STORYBOOK, orderFile)} is missing`);
        continue;
    }
    const order = JSON.parse(read(orderFile));
    if (!order.includes('GridExample.tsx')) {
        report(where, 'order.json does not list GridExample.tsx, the entry file');
    }
    for (const name of order) {
        const own = path.join(DEMOS, folder, 'app', name);
        const inherited = base && path.join(DEMOS, base, 'app', name);
        if (!fs.existsSync(own) && !(inherited && fs.existsSync(inherited))) {
            report(where, `order.json lists ${name}, which is in neither ${folder}/app nor ${base ?? 'a base'}/app`);
        }
    }
    for (const file of globSync(`${DEMOS}/${folder}/app/*`)) {
        if (!order.includes(path.basename(file))) {
            report(where, `${path.basename(file)} is in ${folder}/app but not in order.json`);
        }
    }
    for (const topic of demo.knowledge) {
        if (!topics.has(topic)) {
            report(where, `knowledge names "${topic}", which is not in agent/references`);
        }
    }
    const pageFiles = globSync(`${PAGES}/**/*.stories.tsx`).filter(file => read(file).includes(`title: '${demo.group}/${demo.title.replace(/'/g, "\\'")}'`));
    if (pageFiles.length !== 1) {
        report(where, `expected one story titled "${demo.group}/${demo.title}" under src/pages, found ${pageFiles.length}`);
    }
}

const preview = read(path.join(STORYBOOK, '.storybook/preview.tsx'));
for (const group of new Set(definitions.map(demo => demo.group))) {
    const order = preview.match(new RegExp(`'${group}',\\s*\\[([^\\]]*)\\]`))?.[1];
    const sorted = order ? [...order.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map(([, title]) => title.replace(/\\'/g, "'")) : [];
    const expected = definitions.filter(demo => demo.group === group).map(demo => demo.title);
    if (sorted.join('|') !== expected.join('|')) {
        report('preview.tsx', `storySort for "${group}" is [${sorted.join(', ')}], the catalog has [${expected.join(', ')}]`);
    }
}

const skill = read(path.join(AGENT, 'SKILL.md'));
const indexed = new Set([...skill.matchAll(/`references\/([a-z-]+)\.md`/g)].map(([, topic]) => topic));
for (const topic of indexed) {
    if (!topics.has(topic)) {
        report('agent/SKILL.md', `names references/${topic}.md, which does not exist`);
    }
}
for (const topic of topics) {
    if (!indexed.has(topic)) {
        report('agent/SKILL.md', `does not list references/${topic}.md`);
    }
}

if (problems.length > 0) {
    console.error(problems.join('\n'));
    process.exit(1);
}
console.log(`${definitions.length} demos and ${topics.size} reference files check out.`);
