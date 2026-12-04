import type { IGridExampleFile } from '../grid/GridLivePreview'

/** What a project around an example's files is made from. */
export interface IProjectParameters {
    /** The npm package name. */
    name: string
    /** The example's own files; the first exports `GridExample`. */
    files: IGridExampleFile[]
    /** The props `GridExample` is rendered with. */
    appProps?: object
}

/** One file of a project, with why it is there. */
export interface IProjectFile extends IGridExampleFile {
    /** One short line on what the file is for. */
    purpose: string
    language: 'json' | 'typescript' | 'html'
}

const usesMap = (files: IGridExampleFile[]) => files.some(file => /LeafletMap/.test(file.code))

const usesPackage = (files: IGridExampleFile[], name: string) => files.some(file => file.code.includes(`from '${name}'`))

const toJson = (value: object) => JSON.stringify(value, null, 2) + '\n'

const createPackageJson = (parameters: IProjectParameters) => {
    const isMap = usesMap(parameters.files)
    return toJson({
        name: parameters.name,
        private: true,
        version: '0.0.0',
        type: 'module',
        scripts: { dev: 'vite', build: 'tsc --noEmit && vite build' },
        dependencies: {
            '@fluentui/react': '8.121.5',
            '@talxis/base-controls': 'latest',
            '@talxis/client-libraries': 'latest',
            ...usesPackage(parameters.files, 'dayjs') ? { dayjs: '^1.11.10' } : {},
            ...isMap ? { leaflet: '^1.9.4' } : {},
            react: '^17.0.2',
            'react-dom': '^17.0.2',
        },
        devDependencies: {
            '@types/powerapps-component-framework': '^1.3.14',
            '@types/react': '^17.0.94',
            '@types/react-dom': '^17.0.26',
            '@types/xrm': '^9.0.81',
            '@vitejs/plugin-react': '^4.7.0',
            typescript: '^5.9.3',
            vite: '^5.4.21',
        },
    })
}

const TSCONFIG = toJson({
    compilerOptions: {
        target: 'ES2020',
        module: 'ESNext',
        moduleResolution: 'Bundler',
        jsx: 'react-jsx',
        strict: true,
        noEmit: true,
        skipLibCheck: true,
        esModuleInterop: true,
        resolveJsonModule: true,
        lib: ['ES2021', 'DOM', 'DOM.Iterable'],
        types: ['powerapps-component-framework', 'xrm'],
    },
    include: ['src'],
})

const VITE_CONFIG = `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({ plugins: [react()] })
`

const createIndexHtml = (title: string) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`

const createMain = (parameters: IProjectParameters) => {
    const cssImports = usesMap(parameters.files) ? `import 'leaflet/dist/leaflet.css'\n` : ''
    const props = parameters.appProps ? `\nconst APP_PROPS = ${JSON.stringify(parameters.appProps, null, 4)} as const\n` : ''
    const attributes = parameters.appProps ? ' {...APP_PROPS}' : ''
    return `import ReactDOM from 'react-dom'
import { initializeIcons } from '@fluentui/react'
import { AppThemeProvider, PcfContextProvider, StateProvider } from '@talxis/base-controls'
${cssImports}import { GridExample } from './GridExample'

//once per window: the controls draw Fluent's icon font
initializeIcons()
${props}
//the library supports React 16.8 and 17, so it mounts with ReactDOM.render
ReactDOM.render(<PcfContextProvider>
    <StateProvider>
        <AppThemeProvider>
            <GridExample${attributes} />
        </AppThemeProvider>
    </StateProvider>
</PcfContextProvider>, document.getElementById('root'))
`
}

/** The files of a Vite project that runs the example as it runs here. */
export const createProjectFiles = (parameters: IProjectParameters): IProjectFile[] => [
    { name: 'package.json', language: 'json', purpose: 'React 17 and Fluent UI 8.121.5, the versions the library supports.', code: createPackageJson(parameters) },
    { name: 'tsconfig.json', language: 'json', purpose: 'Lists the Power Apps and Xrm types the column types use.', code: TSCONFIG },
    { name: 'vite.config.ts', language: 'typescript', purpose: 'The React plugin, nothing else.', code: VITE_CONFIG },
    { name: 'index.html', language: 'html', purpose: 'The page the app mounts into.', code: createIndexHtml(parameters.name) },
    {
        name: 'src/main.tsx',
        language: 'typescript',
        purpose: usesMap(parameters.files) ? 'Icons, the root providers and Leaflet\'s CSS.' : 'Icons and the root providers every control needs.',
        code: createMain(parameters),
    },
    ...parameters.files.map((file, index): IProjectFile => ({
        name: `src/${file.name}`,
        language: 'typescript',
        purpose: index === 0 ? 'The app, as on the Code tab.' : 'The app\'s own file, as on the Code tab.',
        code: file.code,
    })),
]
