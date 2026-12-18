import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import fs from 'node:fs';
import path from 'node:path';

const paths: Record<string, string[]> = JSON.parse(fs.readFileSync('tsconfig.json', 'utf8')).compilerOptions.paths;
const aliases = Object.entries(paths).map(([alias, [target]]) => alias.endsWith('/*')
    ? { find: new RegExp(`^${alias.slice(0, -2)}/(.*)$`), replacement: `${path.resolve(target.slice(0, -2))}/$1` }
    : { find: new RegExp(`^${alias}$`), replacement: path.resolve(target) });

const isAlias = (id: string) => aliases.some(({ find }) => find.test(id));
//an ?inline asset is built into dist as a string
const isExternal = (id: string) => !id.startsWith('.') && !id.startsWith('\0') && !path.isAbsolute(id) && !isAlias(id) && !id.endsWith('?inline');

export default defineConfig({
    resolve: { alias: aliases },
    plugins: [dts({ tsconfigPath: './tsconfig.json', entryRoot: 'src' })],
    build: {
        target: 'es2020',
        minify: false,
        sourcemap: true,
        emptyOutDir: true,
        lib: {
            entry: ['src/index.ts', 'src/data/client-libraries/index.ts', 'src/legacy/react-components/index.ts'],
            formats: ['es'],
        },
        rolldownOptions: {
            external: isExternal,
            output: {
                preserveModules: true,
                preserveModulesRoot: 'src',
                entryFileNames: '[name].js',
            },
        },
    },
});
