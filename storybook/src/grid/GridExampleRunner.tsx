import React from 'react'
import Editor from '@monaco-editor/react'
import { ActionButton, initializeIcons, ITheme, mergeStyleSets, Pivot, PivotItem, Text, useTheme } from '@fluentui/react'
import type { IDataProvider, IMemoryProvider } from '@talxis/client-libraries'
import { baseEditorOptions, useMonacoTheme } from '../form/shared/monacoEditor'
import { GridCodeEditor } from './GridCodeEditor'
import { getGridExampleSyntaxError, GridLivePreview, IGridExampleFile } from './GridLivePreview'
import { createDocsDataset, IGridDocsDataset } from './data'
import { AiAssistantPanel } from '../ai/AiAssistantPanel'
import type { IAiKnowledgeTopic } from '../ai/aiPrompt'

//nothing in the grid's tree registers the Fluent icons it draws
initializeIcons()

const getStyles = (theme: ITheme) => mergeStyleSets({
    root: {
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
    },
    toolbar: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
        flexWrap: 'wrap',
        borderBottom: `1px solid ${theme.semanticColors.bodyDivider}`,
        marginBottom: 12,
    },
    actions: {
        display: 'flex',
        alignItems: 'center',
        gap: 4,
    },
    preview: {
        flex: 1,
        minHeight: 0,
    },
    body: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'stretch',
        gap: 12,
        flex: 1,
        minHeight: 0,
    },
    main: {
        display: 'flex',
        flexDirection: 'column',
        flex: '1 1 560px',
        minWidth: 0,
    },
    assistant: {
        flex: '1 1 340px',
        maxWidth: 440,
        minHeight: 520,
        '@media (max-width: 900px)': {
            maxWidth: 'none',
            minHeight: 380,
        },
    },
    split: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
        gap: 12,
        '@media (max-width: 1100px)': {
            gridTemplateColumns: 'minmax(0, 1fr)',
        },
    },
    stacked: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
    },
    edited: {
        color: theme.semanticColors.bodySubtext,
        marginRight: 4,
    },
    frame: {
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        borderRadius: 4,
        overflow: 'hidden',
    },
    error: {
        display: 'block',
        marginTop: 8,
        color: theme.semanticColors.errorText,
    },
})

const useDebounced = <T,>(value: T, delay = 400) => {
    const [debounced, setDebounced] = React.useState(value)
    React.useEffect(() => {
        const timeout = window.setTimeout(() => setDebounced(value), delay)
        return () => window.clearTimeout(timeout)
    }, [value, delay])
    return debounced
}

const toFiles = (seedCode: string | IGridExampleFile[]): IGridExampleFile[] => typeof seedCode === 'string' ? [{ name: 'GridExample.tsx', code: seedCode }] : seedCode

const describeProvider = (provider: IDataProvider) => {
    const memoryProvider = provider as Partial<IMemoryProvider>
    return JSON.stringify({
        metadata: memoryProvider.getMetadata?.(),
        columns: provider.getColumns(),
        records: memoryProvider.getDataSource?.() ?? provider.getRecords().map(record => record.toRawData?.() ?? record.getRecordId()),
    }, null, 2)
}

export type IRunnerTab = 'preview' | 'code' | 'split' | 'data'

const ALL_TABS: IRunnerTab[] = ['preview', 'code', 'data']

/** The AI assistant beside an example. */
export interface IExampleAssistant {
    /** Requests offered before the conversation starts. */
    suggestions?: string[]
    /** The reference files of the agent knowledge base the model reads; all of them when omitted. */
    knowledge?: IAiKnowledgeTopic[]
    /** Whether the panel is open when the page loads. */
    isOpen?: boolean
}

export interface IGridExampleRunnerProps {
    /** The snippet the example starts with, or its files; the first must define a `GridExample` component. */
    seedCode: string | IGridExampleFile[]
    /** The docs dataset handed to the snippet as `provider`, loaded; the sales pipeline when omitted. */
    dataset?: IGridDocsDataset
    /** A provider of the example's own, handed to the snippet as `provider` in place of `dataset`. */
    onCreateProvider?: () => IDataProvider
    /** Handed to the snippet's `GridExample` as its props. */
    previewProps?: object
    /** Drawn above the preview, outside the code the reader edits. */
    renderAbovePreview?: () => React.ReactNode
    /** The tabs shown; leave out `'data'` for an example that does not use the docs dataset. */
    tabs?: IRunnerTab[]
    /** The tab shown first; the preview when omitted. */
    defaultTab?: IRunnerTab
    onTabChange?: (tab: IRunnerTab) => void
    /** Offers the AI assistant, which rewrites the example from what the reader asks. */
    assistant?: IExampleAssistant
    /** The height of the code editor. */
    editorHeight?: string
}

/** A live Grid with tabs for its preview, its editable code and the data it is handed. */
export const GridExampleRunner = (props: IGridExampleRunnerProps) => {
    const monacoTheme = useMonacoTheme()
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const tabs = props.tabs ?? ALL_TABS
    const [tab, setTab] = React.useState<IRunnerTab>(props.defaultTab ?? 'preview')
    const seedFiles = React.useMemo(() => toFiles(props.seedCode), [props.seedCode])
    const [files, setFiles] = React.useState(seedFiles)
    const [activeFile, setActiveFile] = React.useState(seedFiles[0].name)
    const [revision, setRevision] = React.useState(0)
    const [previewError, setPreviewError] = React.useState<string | null>(null)
    const [isCopied, setIsCopied] = React.useState(false)
    const [isAssistantOpen, setIsAssistantOpen] = React.useState(props.assistant?.isOpen ?? false)
    const debouncedFiles = useDebounced(files)
    const debouncedCode = debouncedFiles.find(file => file.name === activeFile)?.code ?? ''
    const createProvider = () => props.onCreateProvider?.() ?? createDocsDataset(props.dataset ?? 'deals')
    const [provider, setProvider] = React.useState(createProvider)
    const [renderedProvider, setRenderedProvider] = React.useState<IDataProvider>()
    const isEdited = JSON.stringify(files) !== JSON.stringify(seedFiles)
    const syntaxError = React.useMemo(() => tab !== 'preview' ? getGridExampleSyntaxError(debouncedCode) : null, [tab, debouncedCode])

    const selectTab = (selected: IRunnerTab) => {
        setTab(selected)
        props.onTabChange?.(selected)
    }

    const reset = () => {
        setFiles(seedFiles)
        setProvider(createProvider())
        setRenderedProvider(undefined)
        setRevision(current => current + 1)
    }

    const onFileChange = (name: string, code: string) => {
        setFiles(current => current.map(file => file.name === name ? { ...file, code } : file))
    }

    //the editor keeps its own models, so a rewrite from outside remounts it
    const replaceFiles = (next: IGridExampleFile[]) => {
        setFiles(next)
        setPreviewError(null)
        if (!next.some(file => file.name === activeFile)) {
            setActiveFile(next[0].name)
        }
        setRevision(current => current + 1)
    }

    const renderPreview = () => <div className={styles.preview}>
        <GridLivePreview key={revision} files={debouncedFiles} provider={provider} previewProps={props.previewProps} onError={setPreviewError} onProviderRendered={setRenderedProvider} />
    </div>

    const renderEditor = () => <>
        {files.length > 1 && <Pivot headersOnly selectedKey={activeFile} onLinkClick={item => setActiveFile(item?.props.itemKey!)}>
            {files.map(file => <PivotItem key={file.name} itemKey={file.name} headerText={file.name} />)}
        </Pivot>}
        <GridCodeEditor key={revision} files={files} activeFile={activeFile} onChange={onFileChange} height={props.editorHeight} />
    </>

    const copy = async () => {
        await navigator.clipboard?.writeText(files.find(file => file.name === activeFile)?.code ?? '')
        setIsCopied(true)
        window.setTimeout(() => setIsCopied(false), 1500)
    }

    const renderTab = () => {
        switch (tab) {
            case 'preview':
                return <>
                    {props.renderAbovePreview?.()}
                    {renderPreview()}
                </>
            case 'code':
                return renderEditor()
            case 'split':
                //three columns do not fit beside the assistant
                return isAssistantOpen
                    ? <div className={styles.stacked}>
                        {renderPreview()}
                        <div>{renderEditor()}</div>
                    </div>
                    : <div className={styles.split}>
                        <div>{renderEditor()}</div>
                        {renderPreview()}
                    </div>
            case 'data':
                return <div className={styles.frame}>
                    <Editor height='480px' language='json' value={describeProvider(renderedProvider ?? provider)} options={{ ...baseEditorOptions, readOnly: true, domReadOnly: true, padding: { top: 12, bottom: 12 } }} theme={monacoTheme} />
                </div>
        }
    }

    return <div className={styles.root}>
        <div className={styles.toolbar}>
            <Pivot headersOnly selectedKey={tab} onLinkClick={item => selectTab(item?.props.itemKey as IRunnerTab)}>
                {tabs.includes('preview') && <PivotItem itemKey='preview' headerText='Preview' itemIcon='View' />}
                {tabs.includes('code') && <PivotItem itemKey='code' headerText='Code' itemIcon='Code' />}
                {tabs.includes('split') && <PivotItem itemKey='split' headerText='Side by side' itemIcon='DoubleColumn' />}
                {tabs.includes('data') && <PivotItem itemKey='data' headerText='Data' itemIcon='Database' />}
            </Pivot>
            <div className={styles.actions}>
                {props.assistant && !isAssistantOpen && <ActionButton iconProps={{ iconName: 'Lightbulb' }} text='Ask AI' onClick={() => setIsAssistantOpen(true)} />}
                {isEdited && <Text variant='small' className={styles.edited}>Edited</Text>}
                <ActionButton iconProps={{ iconName: 'Undo' }} text='Reset' title="Restore the example's code and data" onClick={reset} />
                <ActionButton iconProps={{ iconName: isCopied ? 'CheckMark' : 'Copy' }} text={isCopied ? 'Copied' : files.length > 1 ? 'Copy file' : 'Copy code'} onClick={copy} />
            </div>
        </div>
        <div className={styles.body}>
            <div className={styles.main}>
                {renderTab()}
                {tab !== 'preview' && syntaxError && <Text variant='small' className={styles.error}>{syntaxError}</Text>}
                {tab !== 'preview' && !syntaxError && previewError && <Text variant='small' className={styles.error}>The last preview failed: {previewError}</Text>}
            </div>
            {props.assistant && isAssistantOpen && <div className={styles.assistant}>
                <AiAssistantPanel
                    files={files}
                    onFilesChange={replaceFiles}
                    previewError={previewError}
                    suggestions={props.assistant.suggestions}
                    knowledge={props.assistant.knowledge}
                    onClose={() => setIsAssistantOpen(false)} />
            </div>}
        </div>
    </div>
}
