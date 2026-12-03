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

const GUIDES = path.join(STORYBOOK, 'src/guides');
const guideSource = read(path.join(GUIDES, 'guide.ts'));
const guideOrder = Object.fromEntries([...guideSource.match(/GUIDE_ORDER[^=]*= \{([\s\S]*?)\n\}/)[1].matchAll(/(\w+): \[([^\]]*)\]/g)]
    .map(([, group, titles]) => [group, [...titles.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map(([, title]) => title.replace(/\\'/g, "'"))]));
const guides = globSync(`${GUIDES}/*/*/guide.ts`).map(file => {
    const source = read(file);
    return {
        file: path.relative(STORYBOOK, file),
        folder: path.relative(GUIDES, path.dirname(file)).split(path.sep).join('/'),
        group: source.match(/group: '([^']+)'/)?.[1],
        title: source.match(/title: '((?:[^'\\]|\\.)*)'/)?.[1].replace(/\\'/g, "'"),
        examples: [...source.matchAll(/example: '([^']+)'/g)].map(([, example]) => example),
        knowledge: source.match(/knowledge: \[([^\]]*)\]/)?.[1].match(/'([^']+)'/g)?.map(topic => topic.slice(1, -1)) ?? [],
    };
});

for (const guide of guides) {
    const where = guide.file;
    if (!guide.group || !guide.title) {
        report(where, 'has no group or title');
        continue;
    }
    if (guide.folder.split('/')[0] !== guide.group.toLowerCase()) {
        report(where, `is in the ${guide.group} group but under src/guides/${guide.folder.split('/')[0]}`);
    }
    if (!guideOrder[guide.group]?.includes(guide.title)) {
        report(where, `"${guide.title}" is not in GUIDE_ORDER.${guide.group} in guide.ts`);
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
    const pageFiles = globSync(`${PAGES}/**/*.stories.tsx`).filter(file => read(file).includes(`title: '${guide.group}/${guide.title.replace(/'/g, "\\'")}'`));
    if (pageFiles.length !== 1) {
        report(where, `expected one story titled "${guide.group}/${guide.title}" under src/pages, found ${pageFiles.length}`);
    }
    else if (!read(pageFiles[0]).includes(`getGuide('${guide.folder}')`)) {
        report(path.relative(STORYBOOK, pageFiles[0]), `does not render getGuide('${guide.folder}')`);
    }
}

for (const [group, titles] of Object.entries(guideOrder)) {
    for (const title of titles.filter(title => !guides.some(guide => guide.group === group && guide.title === title))) {
        report('guide.ts', `GUIDE_ORDER.${group} lists "${title}", which has no guide`);
    }
    const order = preview.match(new RegExp(`'${group}',\\s*\\[([^\\]]*)\\]`))?.[1];
    const sorted = order ? [...order.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map(([, title]) => title.replace(/\\'/g, "'")) : [];
    if (sorted.join('|') !== titles.join('|')) {
        report('preview.tsx', `storySort for "${group}" is [${sorted.join(', ')}], GUIDE_ORDER has [${titles.join(', ')}]`);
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
console.log(`${guides.length} guides, ${definitions.length} example apps and ${topics.size} reference files check out.`);
