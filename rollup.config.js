import alias from '@rollup/plugin-alias';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';
import postcss from 'rollup-plugin-postcss';
import resolve from '@rollup/plugin-node-resolve';
import del from 'rollup-plugin-delete';
import dts from 'rollup-plugin-dts';
import { glob } from 'glob';
import fs from 'fs';
import path from 'path';

const PACKAGE = JSON.parse(fs.readFileSync('package.json', 'utf8')).name;
const { paths } = JSON.parse(fs.readFileSync('tsconfig.json', 'utf8')).compilerOptions;
const srcRoot = path.resolve('src');
const distRoot = path.resolve('dist');
const ganttRoot = path.resolve('dist/controls/task-grid/gantt');
const aliases = Object.entries(paths)
    .filter(([aliasName]) => aliasName.endsWith('/*') && aliasName !== '@/*')
    .map(([aliasName, [target]]) => [aliasName.slice(0, -2), target.slice(0, -2)]);
const internalAliases = aliases.map(([aliasName]) => aliasName);
//the emitted declarations keep the aliases, which name their folders under dist
const distPaths = Object.fromEntries(Object.entries(paths).map(([aliasName, targets]) => [aliasName, targets.map((target) => target.replace(/^src\//, 'dist/').replace(/\.ts$/, '.d.ts'))]));
const DTS_BANNER = '/// <reference types="powerapps-component-framework" />\n/// <reference types="xrm" />';

const isInternalSpecifier = (id) => id.startsWith('.') || id.startsWith('@/') || internalAliases.some((aliasName) => id === aliasName || id.startsWith(`${aliasName}/`));

const exportedNames = (source) => [...source.matchAll(/^export (?:type )?\{([^}]*)\}/gm)]
    .flatMap(([, names]) => names.split(','))
    .map((name) => name.trim().split(/\s+as\s+/).pop())
    .filter(Boolean);

let rootExports;
const getRootExports = () => rootExports ??= new Set(exportedNames(fs.readFileSync('dist/index.d.ts', 'utf8')));

const moduleExports = new Map();
const getModuleExports = (file) => {
    if (!moduleExports.has(file)) {
        moduleExports.set(file, []);
        const source = fs.readFileSync(file, 'utf8');
        const reexported = [...source.matchAll(/^export \* from ['"]([^'"]+)['"]/gm)].flatMap(([, specifier]) => {
            const target = path.resolve(path.dirname(file), specifier);
            const candidate = [`${target}.d.ts`, path.join(target, 'index.d.ts')].find((name) => fs.existsSync(name));
            return candidate ? getModuleExports(candidate) : [specifier];
        });
        const declared = [...source.matchAll(/^export (?:declare )?(?:abstract )?(?:interface|type|class|const|function|enum|namespace) (\w+)/gm)].map(([, name]) => name);
        const namespaces = [...source.matchAll(/^export \* as (\w+) from/gm)].map(([, name]) => name);
        moduleExports.set(file, [...exportedNames(source), ...declared, ...namespaces, ...reexported]);
    }
    return moduleExports.get(file);
};

//a module the root exports whole is taken from the package; any other is inlined
const isPublicModule = (file) => {
    const names = getModuleExports(file);
    return names.length > 0 && names.every((name) => getRootExports().has(name));
};

const isBareImport = (id) => {
    if (id.startsWith('\0') || id.startsWith('/') || path.isAbsolute(id) || isInternalSpecifier(id)) {
        return false;
    }
    return !id.startsWith('src/');
};

//a bundle has no files left for the library's own augmentations to name
const augmentations = (retarget) => ({
    name: 'augmentations',
    renderChunk(code) {
        const opening = /declare module (["'])([^"']+)\1 \{/g;
        let result = '';
        let position = 0;
        let match;
        while ((match = opening.exec(code)) !== null) {
            if (!isInternalSpecifier(match[2])) {
                continue;
            }
            let depth = 1;
            let index = match.index + match[0].length;
            while (depth > 0) {
                const char = code[index++];
                depth += char === '{' ? 1 : char === '}' ? -1 : 0;
            }
            const body = code.slice(match.index + match[0].length, index - 1);
            const augmentsRoot = retarget && [...body.matchAll(/^\s*(?:interface|type)\s+(\w+)/gm)].every(([, name]) => getRootExports().has(name));
            result += code.slice(position, match.index) + (augmentsRoot ? `declare module '${PACKAGE}' {${body}}` : body);
            position = index;
            opening.lastIndex = index;
        }
        return result + code.slice(position);
    },
});

const types = (input, file, { external = () => false, retarget = false } = {}) => ({
    input,
    output: { file, format: 'esm', banner: DTS_BANNER, paths: (id) => path.isAbsolute(id) ? PACKAGE : id },
    makeAbsoluteExternalsRelative: false,
    external: (id, importer, isResolved) => /\.css$/.test(id) || (isResolved && path.isAbsolute(id) && external(id)),
    plugins: [dts({ compilerOptions: { baseUrl: '.', paths: distPaths } }), augmentations(retarget)],
});

export default [
    {
        input: glob.sync("src/**/index.ts"),
        output: [
            {
                dir: 'dist',
                format: 'esm',
                preserveModules: true,
                sourcemap: true
            }
        ],
        external(id) {
            return isBareImport(id);
        },
        plugins: [
            del({ hook: "buildStart", targets: ['dist/*'] }),
            alias({
                entries: [
                    ...aliases.map(([aliasName, folder]) => ({ find: aliasName, replacement: path.resolve(folder) })),
                    { find: /^@\//, replacement: `${srcRoot}/` },
                ],
            }),
            commonjs(),
            resolve(),
            typescript({
                tsconfig: './tsconfig.json',
                sourceMap: true,
                inlineSources: true,
            }),
            postcss(),
        ],
    },
    types('dist/index.d.ts', 'dist/index.d.ts'),
    //the Gantt takes the root's types from the package, so both entries share one copy
    types('dist/controls/task-grid/gantt/index.d.ts', 'dist/controls/task-grid/gantt/index.d.ts', {
        external: (id) => id.startsWith(distRoot) && !id.startsWith(ganttRoot) && isPublicModule(id),
        retarget: true,
    }),
];
