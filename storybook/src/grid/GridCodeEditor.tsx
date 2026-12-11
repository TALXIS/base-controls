import React from 'react'
import Editor, { Monaco, OnMount } from '@monaco-editor/react'
import { Dropdown, ITheme, mergeStyleSets, useTheme } from '@fluentui/react'
import { baseEditorOptions, configureTypeScriptCompiler, registerExtraLibs, useMonacoTheme } from '../form/shared/monacoEditor'
import { gridSandboxDeclarations, gridSandboxImportOnlyDeclarations } from './gridSandboxDeclarations'
import LIBRARY_EXPORTS from 'virtual:base-controls-exports'
import { gridSandboxReactDeclarations } from './gridSandboxReactDeclarations'
import type { IGridExampleFile } from './GridLivePreview'

const getStyles = (theme: ITheme) => mergeStyleSets({
    frame: {
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        borderRadius: 4,
        overflow: 'hidden',
    },
    explorer: {
        display: 'grid',
        gridTemplateColumns: '190px minmax(0, 1fr)',
    },
    files: {
        display: 'flex',
        flexDirection: 'column',
        padding: '6px 0',
        overflowY: 'auto',
        borderRight: `1px solid ${theme.semanticColors.bodyDivider}`,
        background: theme.palette.neutralLighterAlt,
    },
    file: {
        padding: '5px 12px',
        border: 0,
        background: 'transparent',
        color: theme.semanticColors.bodyText,
        font: 'inherit',
        fontSize: 13,
        textAlign: 'left',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        cursor: 'pointer',
        selectors: {
            ':hover': { background: theme.palette.neutralLighter },
        },
    },
    activeFile: {
        fontWeight: 600,
        background: theme.palette.themeLighter,
        selectors: {
            ':hover': { background: theme.palette.themeLighter },
        },
    },
    picker: {
        marginBottom: 8,
    },
})

//below this width the file list becomes a dropdown
const EXPLORER_MIN_WIDTH = 620

const useWidth = (ref: React.RefObject<HTMLElement>) => {
    const [width, setWidth] = React.useState(Infinity)
    React.useLayoutEffect(() => {
        const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
        if (ref.current) {
            observer.observe(ref.current)
        }
        return () => observer.disconnect()
    }, [])
    return width
}

let editorCount = 0

//the packages an example imports from hold the same names as the globals
const SANDBOX_PACKAGES = ['@talxis/base-controls', '@talxis/base-controls/data', '@talxis/client-libraries']
//typings a guide adds for what only its examples import, such as the field controls
const GUIDE_TYPINGS = Object.values(import.meta.glob('../guides/*/*/sandbox-typings.txt', { query: '?raw', import: 'default', eager: true }) as Record<string, string>).join('\n')
//the package's TextField is the field control a guide declares, not Fluent's global
const FLUENT_TEXT_FIELD = /^declare const TextField: .*$/m
const getPackageDeclarations = (name: string) => name === '@talxis/base-controls' ? gridSandboxDeclarations.replace(FLUENT_TEXT_FIELD, '') : gridSandboxDeclarations
const asPackage = (name: string) => `declare module '${name}' {\n${getPackageDeclarations(name).replace(/^declare module .*$/gm, '').replace(/^declare /gm, '')}\n${name === '@talxis/base-controls' ? gridSandboxImportOnlyDeclarations + GUIDE_TYPINGS.replace(/^declare /gm, '') : ''}\n}`
const ENTRY_MODULES: Record<string, string> = { '.': '@talxis/base-controls', './data': '@talxis/base-controls/data' }
const VALUE_DECLARATION = new Set(['const', 'let', 'var', 'class', 'function', 'enum', 'namespace'])
const TYPE_DECLARATION = new Set(['class', 'interface', 'type', 'enum'])
const DECLARATION = /\b(const|let|var|class|function|enum|namespace|interface|type)(?=\s+(\w+))/g
const EXPORT_LIST = /export\s*\{([^}]*)\}/g
const getDeclaredNames = (typings: string) => {
    const keywordsByName = new Map<string, Set<string>>()
    const listedNames = new Set<string>()
    for (const [, keyword, name] of typings.matchAll(DECLARATION)) {
        keywordsByName.set(name, (keywordsByName.get(name) ?? new Set()).add(keyword))
    }
    for (const [, list] of typings.matchAll(EXPORT_LIST)) {
        list.match(/\w+/g)?.forEach(name => listedNames.add(name))
    }
    return (name: string, keywords: Set<string>) =>
        listedNames.has(name) || [...keywordsByName.get(name) ?? []].some(keyword => keywords.has(keyword))
}
//loose typings for the exports the hand-written ones lack
const getUndeclaredExports = (typings: string) => {
    const isDeclared = getDeclaredNames(typings)
    return Object.entries(ENTRY_MODULES).map(([entry, module]) => {
        const declarations = LIBRARY_EXPORTS.filter(([exportEntry]) => exportEntry === entry).flatMap(([, name, kind]) => [
            kind !== 'type' && !isDeclared(name, VALUE_DECLARATION) ? `export const ${name}: any;` : '',
            kind !== 'value' && !isDeclared(name, TYPE_DECLARATION) ? `export type ${name}<A = any, B = any, C = any, D = any> = any;` : '',
        ])
        return `declare module '${module}' {\n${declarations.filter(Boolean).join('\n')}\n}`
    }).join('\n')
}
let sandboxTypings: string | undefined
const getSandboxTypings = () => {
    if (sandboxTypings === undefined) {
        const declaredTypings = [gridSandboxDeclarations, gridSandboxReactDeclarations, ...SANDBOX_PACKAGES.map(asPackage)].join('\n')
        sandboxTypings = [declaredTypings, getUndeclaredExports(declaredTypings)].join('\n')
    }
    return sandboxTypings
}

//Monaco's typings do not name ModuleDetectionKind.Force
const MODULE_DETECTION_FORCE = 3

interface IGridCodeEditorProps {
    files: IGridExampleFile[]
    /** The name of the file shown. */
    activeFile: string
    onChange: (name: string, code: string) => void
    onActiveFileChange: (name: string) => void
    height?: string
    /** Shows the files without letting the reader change them. */
    readOnly?: boolean
}

const LANGUAGES: Record<string, string> = { json: 'json', html: 'html' }

const getLanguage = (name: string) => LANGUAGES[name.split('.').pop() ?? ''] ?? 'typescript'

/** The editable Monaco window behind the Code toggle of the live Grid examples. */
export const GridCodeEditor = (props: IGridCodeEditorProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const monacoTheme = useMonacoTheme()
    //a folder per editor: a docs page shows several examples at once
    const folder = React.useMemo(() => `file:///sandbox/grid-example-${++editorCount}/`, [])
    const monacoRef = React.useRef<Monaco>()
    const activeFile = props.files.find(file => file.name === props.activeFile) ?? props.files[0]
    const rootRef = React.useRef<HTMLDivElement>(null)
    const width = useWidth(rootRef)
    const hasFiles = props.files.length > 1
    const isExplorer = hasFiles && width >= EXPLORER_MIN_WIDTH

    //every file has a model, so the shown one sees what it imports from the others
    const syncModels = () => {
        const monaco = monacoRef.current
        for (const file of props.files) {
            const uri = monaco?.Uri.parse(folder + file.name)
            const model = uri && (monaco!.editor.getModel(uri) ?? monaco!.editor.createModel(file.code, getLanguage(file.name), uri))
            if (model && model.getValue() !== file.code) {
                model.setValue(file.code)
            }
        }
    }

    React.useEffect(syncModels, [props.files])

    const handleMount: OnMount = (_editor, monaco) => {
        monacoRef.current = monaco
        configureTypeScriptCompiler(monaco)
        const { typescriptDefaults } = monaco.languages.typescript
        //as modules, two open editors do not both declare `GridExample`
        typescriptDefaults.setCompilerOptions({ ...typescriptDefaults.getCompilerOptions(), moduleDetection: MODULE_DETECTION_FORCE })
        //the worker only sees models in an editor otherwise, so imports between example files fail
        typescriptDefaults.setEagerModelSync(true)
        registerExtraLibs(monaco, getSandboxTypings(), 'file:///sandbox/grid-runtime.d.ts')
        syncModels()
    }

    const editor = <Editor
        path={folder + activeFile.name}
        height={props.height ?? '560px'}
        defaultLanguage="typescript"
        language={getLanguage(activeFile.name)}
        value={activeFile.code}
        onMount={handleMount}
        onChange={nextValue => props.onChange(activeFile.name, nextValue ?? '')}
        options={{
            ...baseEditorOptions,
            readOnly: props.readOnly,
            domReadOnly: props.readOnly,
            padding: { top: 12, bottom: 0 },
            quickSuggestions: { comments: false, other: true, strings: true },
        }}
        theme={monacoTheme} />

    return <div ref={rootRef}>
        {hasFiles && !isExplorer && <Dropdown
            className={styles.picker}
            ariaLabel='File'
            selectedKey={activeFile.name}
            options={props.files.map(file => ({ key: file.name, text: file.name }))}
            onChange={(_event, option) => props.onActiveFileChange(String(option!.key))} />}
        <div className={`${styles.frame} ${isExplorer ? styles.explorer : ''}`}>
            {isExplorer && <div className={styles.files} role='tablist' aria-label='Files'>
                {props.files.map(file => <button
                    key={file.name}
                    role='tab'
                    aria-selected={file.name === activeFile.name}
                    title={file.name}
                    className={`${styles.file} ${file.name === activeFile.name ? styles.activeFile : ''}`}
                    onClick={() => props.onActiveFileChange(file.name)}>
                    {file.name}
                </button>)}
            </div>}
            {editor}
        </div>
    </div>
}
