#!/usr/bin/env node
//@talxis/create-frontend: a Vite + React app on @talxis/frontend, with the coding-agent skill installed
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync } from 'node:fs';
import { cp, readdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const USAGE = `Usage: create-frontend <dir> [--library <spec>] [--no-install]

  Creates a Vite + React + TypeScript app on @talxis/frontend in <dir>, ready to become a Power Apps code app.
  Its postinstall installs the coding-agent skill into .claude/skills/talxis-frontend and points AGENTS.md at it.

  --library <spec>  The @talxis/frontend dependency, such as a version or a file: tarball
  --no-install      Write the files without running npm install`;

const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
        library: { type: 'string' },
        'no-install': { type: 'boolean', default: false },
        help: { type: 'boolean', short: 'h', default: false },
    },
});

if (values.help) {
    console.log(USAGE);
    process.exit(0);
}

if (positionals.length !== 1) {
    console.error(USAGE);
    process.exit(1);
}

const root = path.dirname(fileURLToPath(import.meta.url));
const target = path.resolve(positionals[0]);
const name = path.basename(target).toLowerCase().replace(/[^a-z0-9._-]+/g, '-');

if (existsSync(target) && (await readdir(target)).length > 0) {
    console.error(`${target} is not empty.`);
    process.exit(1);
}

const { version } = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));

const packageJson = {
    name,
    private: true,
    version: '0.0.0',
    type: 'module',
    scripts: {
        dev: 'vite',
        build: 'tsc && vite build',
        preview: 'vite preview',
        postinstall: 'talxis-frontend-agent',
    },
    dependencies: {
        '@fluentui/react': '8.121.5',
        '@fluentui/react-components': '^9.75.3',
        '@fluentui/react-icons': '^2.0.347',
        '@talxis/frontend': values.library ?? `^${version}`,
        react: '^17.0.2',
        'react-dom': '^17.0.2',
    },
    devDependencies: {
        '@types/react': '17.0.90',
        '@types/react-dom': '^17.0.21',
        '@vitejs/plugin-react': '^5.0.0',
        typescript: '^5.9.3',
        vite: '^7.1.0',
    },
};

await cp(path.join(root, 'template'), target, { recursive: true });
//npm leaves .gitignore out of published packages
await rename(path.join(target, '_gitignore'), path.join(target, '.gitignore'));
await writeFile(path.join(target, 'package.json'), `${JSON.stringify(packageJson, null, 2)}\n`);
console.log(`Created ${name} in ${target}`);

if (!values['no-install']) {
    const install = spawn('npm', ['install'], { cwd: target, stdio: 'inherit', shell: process.platform === 'win32' });
    const [code] = await once(install, 'exit');
    if (code !== 0) {
        console.error(`npm install failed. Run it again in ${target}.`);
        process.exit(code ?? 1);
    }
}

const relative = path.relative(process.cwd(), target) || '.';
console.log(`
Next:
  cd ${relative}${values['no-install'] ? '\n  npm install' : ''}
  npm run dev

Then open Claude Code or another coding agent in ${relative} and ask it to build your app.`);
