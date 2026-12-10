import { globSync } from 'glob';
import fs from 'fs';
import path from 'path';
import { rollup } from 'rollup';
import dts from 'rollup-plugin-dts';
import { readAliases } from './aliases.mjs';

const PACKAGE = JSON.parse(fs.readFileSync('package.json', 'utf8')).name;
const ROOT_DTS = 'dist/index.d.ts';
const SUBPATH_ROOTS = ['dist/controls/task-grid/gantt'];

const toPosixPath = (value) => value.split(path.sep).join('/');
const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const resolveAliases = () => {
    const distRoot = path.resolve('dist');
    const aliasTargets = readAliases().map(([aliasName, folder]) => [aliasName, path.join(distRoot, path.relative('src', folder))]);
    const aliasPattern = new RegExp(`(['"])((?:${aliasTargets.map(([aliasName]) => escape(aliasName)).join('|')})(?:\\/[^'"]*)?|@\\/[^'"]+)\\1`, 'g');

    const toRelativeModuleSpecifier = (fromFile, targetPath) => {
        const relativePath = path.relative(path.dirname(fromFile), targetPath);
        return toPosixPath(relativePath.startsWith('.') ? relativePath : `./${relativePath}`);
    };

    const resolveAliasPath = (specifier) => {
        if (specifier.startsWith('@/')) {
            return path.join(distRoot, specifier.slice(2));
        }
        const match = aliasTargets.find(([alias]) => specifier === alias || specifier.startsWith(`${alias}/`));
        if (!match) {
            return null;
        }
        const [alias, targetRoot] = match;
        const remainder = specifier.slice(alias.length).replace(/^\//, '');
        return remainder ? path.join(targetRoot, remainder) : targetRoot;
    };

    for (const file of globSync('dist/**/*.d.ts')) {
        const source = fs.readFileSync(file, 'utf8');
        const next = source.replace(aliasPattern, (fullMatch, quote, specifier) => {
            const resolvedPath = resolveAliasPath(specifier);
            return resolvedPath ? `${quote}${toRelativeModuleSpecifier(file, resolvedPath)}${quote}` : fullMatch;
        });
        if (next !== source) {
            fs.writeFileSync(file, next);
        }
    }
};

const bundleRootTypes = async () => {
    const bundle = await rollup({ input: ROOT_DTS, external: [/\.css$/], plugins: [dts()] });
    await bundle.write({ file: ROOT_DTS, format: 'esm', banner: '/// <reference types="powerapps-component-framework" />\n/// <reference types="xrm" />' });
    await bundle.close();
};

//the bundle has no files left for a relative augmentation to name
const unwrapAugmentations = () => {
    const source = fs.readFileSync(ROOT_DTS, 'utf8');
    const opening = /declare module ["']\.{1,2}\/[^"']*["'] \{/g;
    let result = '';
    let position = 0;
    let match;
    while ((match = opening.exec(source)) !== null) {
        let depth = 1;
        let index = match.index + match[0].length;
        while (depth > 0) {
            const char = source[index++];
            if (char === '{') {
                depth++;
            }
            else if (char === '}') {
                depth--;
            }
        }
        result += source.slice(position, match.index) + source.slice(match.index + match[0].length, index - 1);
        position = index;
        opening.lastIndex = index;
    }
    fs.writeFileSync(ROOT_DTS, result + source.slice(position));
};

//a class with private members only matches its own declaration
const linkSubpaths = () => {
    const rootExports = new Set(
        [...fs.readFileSync(ROOT_DTS, 'utf8').matchAll(/^export (?:type )?\{([^}]*)\}/gm)]
            .flatMap(([, names]) => names.split(','))
            .map(name => name.trim().split(/\s+as\s+/).pop())
            .filter(Boolean)
    );

    const isOutside = (file, specifier, root) => {
        if (!specifier.startsWith('.')) {
            return false;
        }
        const target = path.resolve(path.dirname(file), specifier);
        return !target.startsWith(path.resolve(root) + path.sep) && target !== path.resolve(root);
    };

    const importedNames = clause => clause.split(',').map(name => name.trim().replace(/^type\s+/, '').split(/\s+as\s+/)[0]).filter(Boolean);
    const declaredNames = body => [...body.matchAll(/^\s*(?:interface|type)\s+(\w+)/gm)].map(([, name]) => name);

    for (const root of SUBPATH_ROOTS) {
        for (const file of globSync(`${root}/**/*.d.ts`)) {
            const source = fs.readFileSync(file, 'utf8');
            let next = source.replace(/(import (?:type )?\{([^}]*)\} from )(['"])([^'"]+)\3/g, (match, head, clause, quote, specifier) =>
                isOutside(file, specifier, root) && importedNames(clause).every(name => rootExports.has(name)) ? `${head}${quote}${PACKAGE}${quote}` : match
            );
            next = next.replace(/declare module (['"])([^'"]+)\1 \{([\s\S]*?)\n\}/g, (match, quote, specifier, body) =>
                isOutside(file, specifier, root) && declaredNames(body).every(name => rootExports.has(name))
                    ? `declare module ${quote}${PACKAGE}${quote} {${body}\n}`
                    : match
            );
            if (next !== source) {
                fs.writeFileSync(file, next);
            }
        }
    }
};

resolveAliases();
await bundleRootTypes();
unwrapAugmentations();
linkSubpaths();
