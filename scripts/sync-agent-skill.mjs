#!/usr/bin/env node
//copies agent/references into the frontend skill of a TALXIS/skills checkout; --check only compares
import { copyFileSync, existsSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SOURCE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../agent/references');
const isCheck = process.argv.includes('--check');
const checkout = process.argv.slice(2).find(argument => !argument.startsWith('--'));
const target = checkout && path.resolve(checkout, 'plugins/implement/skills/frontend/references');

if (!target || !existsSync(target)) {
    console.error('Usage: node scripts/sync-agent-skill.mjs <checkout of TALXIS/skills> [--check]');
    process.exit(1);
}

const isOurs = name => /^talxis-frontend(-[a-z-]+)?\.md$/.test(name);
const read = file => existsSync(file) ? readFileSync(file, 'utf8') : undefined;
const names = readdirSync(SOURCE).filter(isOurs);
const changed = names.filter(name => read(path.join(SOURCE, name)) !== read(path.join(target, name)));
const removed = readdirSync(target).filter(name => isOurs(name) && !names.includes(name));

if (!isCheck) {
    changed.forEach(name => copyFileSync(path.join(SOURCE, name), path.join(target, name)));
    removed.forEach(name => rmSync(path.join(target, name)));
}
[...changed, ...removed].forEach(name => console.log(`${isCheck ? 'differs' : 'updated'}: ${name}`));
console.log(`${names.length} files, ${changed.length + removed.length} ${isCheck ? 'different' : 'updated'}`);
process.exitCode = isCheck && changed.length + removed.length > 0 ? 1 : 0;
