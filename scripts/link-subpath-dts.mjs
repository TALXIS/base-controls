import { globSync } from 'glob';
import fs from 'fs';
import path from 'path';

//a class with private members only matches its own declaration
const PACKAGE = JSON.parse(fs.readFileSync('package.json', 'utf8')).name;
const SUBPATH_ROOTS = ['dist/controls/task-grid/gantt'];

const rootExports = new Set(
    [...fs.readFileSync('dist/index.d.ts', 'utf8').matchAll(/^export (?:type )?\{([^}]*)\}/gm)]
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

let rewritten = 0;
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
            rewritten++;
        }
    }
}
console.log(`link-subpath-dts: ${rewritten} files point at ${PACKAGE}`);
