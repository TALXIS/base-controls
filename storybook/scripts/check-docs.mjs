import fs from 'fs';
import path from 'path';
import { globSync } from 'glob';
import { spawnSync } from 'child_process';
import { fileURLToPath } from 'url';

const STORYBOOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DEMOS = path.join(STORYBOOK, 'src/demos');
const PAGES = path.join(STORYBOOK, 'src/pages');
const AGENT = path.resolve(STORYBOOK, '../agent');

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

const references = globSync(`${AGENT}/references/*.md`).sort();
const topics = new Set(references.map(file => path.basename(file, '.md').replace(/^talxis-frontend-/, '')));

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

const GUIDES = path.join(STORYBOOK, 'src/guides');
const orderSource = read(path.join(GUIDES, 'order.ts'));
const parseTitles = text => [...text.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map(([, title]) => title.replace(/\\'/g, "'"));
const parseRecord = name => Object.fromEntries([...orderSource.match(new RegExp(`${name}[^=]*= \\{([\\s\\S]*?)\\n\\}`))[1].matchAll(/(?:'((?:[^'\\]|\\.)*)'|(\w+)): \[([^\]]*)\]/g)]
    .map(([, quoted, bare, titles]) => [(quoted ?? bare).replace(/\\'/g, "'"), parseTitles(titles)]));
const guideOrder = parseRecord('GUIDE_ORDER');
const guideSubpages = parseRecord('GUIDE_SUBPAGES');
const slugOf = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
//Storybook ids a story by its export name, split into words as lodash's startCase does
const storyNameFromExport = name => (name.match(/[A-Z]+(?=[A-Z][a-z])|[A-Z]?[a-z]+|[A-Z]+|\d+/g) ?? []).join(' ');
const storyPathOf = guide => guide.parent
    ? `${guide.group}/${guide.parent}/${guide.title}`
    : guideSubpages[guide.title] ? `${guide.group}/${guide.title}/Overview` : `${guide.group}/${guide.title}`;
const guides = globSync(`${GUIDES}/*/*/guide.ts`).map(file => {
    const source = read(file);
    return {
        file: path.relative(STORYBOOK, file),
        folder: path.relative(GUIDES, path.dirname(file)).split(path.sep).join('/'),
        group: source.match(/group: '([^']+)'/)?.[1],
        title: source.match(/title: '((?:[^'\\]|\\.)*)'/)?.[1].replace(/\\'/g, "'"),
        parent: source.match(/parent: '((?:[^'\\]|\\.)*)'/)?.[1].replace(/\\'/g, "'"),
        examples: [...source.matchAll(/example: '([^']+)'/g)].map(([, example]) => example),
        usedIn: parseTitles(source.match(/usedIn: \[([^\]]*)\]/)?.[1] ?? ''),
        knowledge: source.match(/knowledge: \[([^\]]*)\]/)?.[1].match(/'([^']+)'/g)?.map(topic => topic.slice(1, -1)) ?? [],
        texts: [...source.matchAll(/^\s*(lead|text): '((?:[^'\\]|\\.)*)'/gm)].map(([, kind, text]) => ({ kind, text: text.replace(/\\'/g, "'") })),
    };
});

//a page is scanned, not read: one short sentence per lead and section
const MAX_TEXT = 100;

for (const guide of guides) {
    const where = guide.file;
    if (!guide.group || !guide.title) {
        report(where, 'has no group or title');
        continue;
    }
    if (guide.folder.split('/')[0] !== guide.group.toLowerCase()) {
        report(where, `is in the ${guide.group} group but under src/guides/${guide.folder.split('/')[0]}`);
    }
    if (guide.parent) {
        if (!guideOrder[guide.group]?.includes(guide.parent)) {
            report(where, `its parent "${guide.parent}" is not in GUIDE_ORDER.${guide.group} in order.ts`);
        }
        if (!guideSubpages[guide.parent]?.includes(guide.title)) {
            report(where, `"${guide.title}" is not in GUIDE_SUBPAGES['${guide.parent}'] in order.ts`);
        }
    }
    else if (!guideOrder[guide.group]?.includes(guide.title)) {
        report(where, `"${guide.title}" is not in GUIDE_ORDER.${guide.group} in order.ts`);
    }
    for (const title of guide.usedIn) {
        if (!definitions.some(definition => definition.title === title)) {
            report(where, `usedIn names "${title}", which is no example app`);
        }
    }
    for (const { kind, text } of guide.texts) {
        if (text.length > MAX_TEXT) {
            report(where, `${kind} is ${text.length} characters, over ${MAX_TEXT}: "${text.slice(0, 60)}…"`);
        }
    }
    for (const example of guide.examples) {
        const folder = path.join(GUIDES, guide.folder, example);
        if (!fs.existsSync(path.join(folder, 'GridExample.tsx'))) {
            report(where, `example "${example}" has no ${guide.folder}/${example}/GridExample.tsx`);
            continue;
        }
        const orderFile = path.join(folder, 'order.json');
        if (fs.existsSync(orderFile)) {
            const files = globSync(`${folder}/*.{ts,tsx}`).map(file => path.basename(file));
            const order = JSON.parse(read(orderFile));
            for (const name of order.filter(name => !files.includes(name))) {
                report(where, `example "${example}" lists ${name} in order.json, which does not exist`);
            }
            for (const name of files.filter(name => !order.includes(name))) {
                report(where, `example "${example}" has ${name}, which order.json leaves out`);
            }
        }
    }
    for (const topic of guide.knowledge) {
        if (!topics.has(topic)) {
            report(where, `knowledge names "${topic}", which is not in agent/references`);
        }
    }
    const storyPath = storyPathOf(guide);
    const pageFiles = globSync(`${PAGES}/**/*.stories.tsx`).filter(file => read(file).includes(`title: '${storyPath.replace(/'/g, "\\'")}'`));
    if (pageFiles.length !== 1) {
        report(where, `expected one story titled "${storyPath}" under src/pages, found ${pageFiles.length}`);
    }
    else if (!read(pageFiles[0]).includes(`getGuide('${guide.folder}')`)) {
        report(path.relative(STORYBOOK, pageFiles[0]), `does not render getGuide('${guide.folder}')`);
    }
    else {
        const exportName = read(pageFiles[0]).match(/export const (\w+)/)?.[1] ?? '';
        const storyName = storyPath.split('/').at(-1);
        if (slugOf(storyNameFromExport(exportName)) !== slugOf(storyName)) {
            report(path.relative(STORYBOOK, pageFiles[0]), `export ${exportName} gives a story id other than "${storyName}", which breaks links to it`);
        }
    }
}

const sortSource = preview.match(/storySort:\s*\{\s*order:\s*(\[[\s\S]*?\n\s*\]),?\s*\}/)?.[1];
const storySort = sortSource ? new Function(`return ${sortSource}`)() : [];
for (const [group, titles] of Object.entries(guideOrder)) {
    for (const title of titles.filter(title => !guides.some(guide => guide.group === group && !guide.parent && guide.title === title))) {
        report('order.ts', `GUIDE_ORDER.${group} lists "${title}", which has no guide`);
    }
    const expected = titles.flatMap(title => guideSubpages[title] ? [title, ['Overview', ...guideSubpages[title]]] : [title]);
    const sorted = storySort[storySort.indexOf(group) + 1];
    if (JSON.stringify(sorted) !== JSON.stringify(expected)) {
        report('preview.tsx', `storySort for "${group}" is ${JSON.stringify(sorted)}, order.ts gives ${JSON.stringify(expected)}`);
    }
}
for (const [parent, titles] of Object.entries(guideSubpages)) {
    for (const title of titles.filter(title => !guides.some(guide => guide.parent === parent && guide.title === title))) {
        report('order.ts', `GUIDE_SUBPAGES['${parent}'] lists "${title}", which has no guide`);
    }
}

const START = 'talxis-frontend.md';
//an agent reads a file whole, and its tools cut the output at 30,000 characters
const MAX_REFERENCE = 28_000;
const index = new Set([...read(path.join(AGENT, 'references', START)).matchAll(/^\| `(talxis-frontend-[a-z-]+\.md)` \|/gm)].map(([, name]) => name));

for (const file of [path.join(AGENT, 'SKILL.md'), ...references]) {
    const text = read(file);
    const where = `agent/${path.relative(AGENT, file)}`;
    for (const name of new Set(text.match(/\btalxis-frontend(?:-[a-z]+)*\.md\b/g))) {
        if (!fs.existsSync(path.join(AGENT, 'references', name))) {
            report(where, `names ${name}, which does not exist`);
        }
    }
    const headings = new Map();
    for (const [, name, heading] of text.matchAll(/`(talxis-frontend(?:-[a-z]+)*\.md)`, "([^"]+)"/g)) {
        headings.set(`${name}, "${heading}"`, [name, heading]);
    }
    for (const [label, [name, heading]] of headings) {
        const target = path.join(AGENT, 'references', name);
        const titles = fs.existsSync(target) ? [...read(target).matchAll(/^#+ (.+)$/gm)].map(([, title]) => title.replace(/`/g, '').trim()) : [];
        if (!titles.includes(heading.replace(/`/g, '').trim())) {
            report(where, `points to ${label}, which is no heading there`);
        }
    }
    if (path.basename(file) === 'SKILL.md') {
        continue;
    }
    if (!/^> \*\*Needed because:\*\*/m.test(text) || !/^> \*\*Remove when:\*\*/m.test(text)) {
        report(where, 'has no "Needed because" and "Remove when" lines');
    }
    if (text.length > MAX_REFERENCE) {
        report(where, `is ${text.length} characters, over ${MAX_REFERENCE}`);
    }
    if (path.basename(file) !== START && !index.has(path.basename(file))) {
        report(where, `is not in the "All files" table of ${START}`);
    }
}

const labelCatalog = spawnSync(process.execPath, [path.resolve(STORYBOOK, '../scripts/generate-label-catalog.mjs'), '--check'], { encoding: 'utf8' });
if (labelCatalog.status !== 0) {
    problems.push(labelCatalog.stderr.trim() || 'agent/references/talxis-frontend-label-keys.md: the label catalog check failed');
}

if (problems.length > 0) {
    console.error(problems.join('\n'));
    process.exit(1);
}
console.log(`${guides.length} guides, ${definitions.length} example apps and ${topics.size} reference files check out.`);
