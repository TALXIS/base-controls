import dts from 'rollup-plugin-dts';

export default {
    input: ['dist/index.d.ts'],
    output: [{ file: 'dist/index.d.ts', format: 'esm', banner: '/// <reference types="powerapps-component-framework" />\n/// <reference types="xrm" />' }],
    external: [/\.css$/],
    plugins: [dts()],
};
