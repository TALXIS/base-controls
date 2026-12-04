import React from 'react'
import Editor from '@monaco-editor/react'
import { ActionButton, initializeIcons, ITheme, mergeStyleSets, Pivot, PivotItem, PrimaryButton, Text, useTheme } from '@fluentui/react'
import type { IDataProvider, IMemoryProvider } from '@talxis/client-libraries'
import { baseEditorOptions, useMonacoTheme } from '../form/shared/monacoEditor'
import { GridCodeEditor } from './GridCodeEditor'
import { getGridExampleSyntaxError, GridLivePreview, IGridExampleFile } from './GridLivePreview'
import { createDocsDataset, IGridDocsDataset } from './data'
import { AiAssistantPanel } from '../ai/AiAssistantPanel'
import type { IAiKnowledgeTopic } from '../ai/aiPrompt'
import { DemoCaption, DemoCursor, DemoHighlights, IDemoFrame, IExampleDemo, playDemo } from './demo'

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
    play: {
        marginRight: 8,
        borderRadius: 16,
    },
    preview: {
        flex: 1,
        minHeight: 0,
    },
    drawer: {
        position: 'fixed',
        top: 0,
        right: 0,
        bottom: 0,
        zIndex: 1000,
        width: 'min(440px, 100vw)',
        padding: 8,
        boxSizing: 'border-box',
        boxShadow: theme.effects.elevation64,
        background: theme.semanticColors.bodyBackground,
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

export type IRunnerTab = 'preview' | 'code' | 'data'

const ALL_TABS: IRunnerTab[] = ['preview', 'code', 'data']

/** The AI assistant beside an example. */
export interface IExampleAssistant {
    /** Requests offered before the conversation starts. */
    suggestions?: string[]
    /** The reference files of the page, read before the others. */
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
    /** Highlights drawn on the preview at once, and steps a Play demo button runs. */
    demo?: IExampleDemo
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
    const previewRef = React.useRef<HTMLDivElement | null>(null)
    const [previewElement, setPreviewElement] = React.useState<HTMLDivElement | null>(null)
    const demoController = React.useRef<AbortController>()
    const [demoFrame, setDemoFrame] = React.useState<IDemoFrame>()
    const [demoError, setDemoError] = React.useState<string>()
    const [hasPlayed, setHasPlayed] = React.useState(false)
    const [isTouched, setIsTouched] = React.useState(false)
    const demoSteps = props.demo?.steps ?? []
    const isPlaying = demoFrame !== undefined && !demoError
    const syntaxError = React.useMemo(() => tab !== 'preview' ? getGridExampleSyntaxError(debouncedCode) : null, [tab, debouncedCode])

    const selectTab = (selected: IRunnerTab) => {
        setTab(selected)
        props.onTabChange?.(selected)
    }

    const stopDemo = () => {
        demoController.current?.abort()
        setDemoFrame(undefined)
        setDemoError(undefined)
    }

    React.useEffect(() => () => demoController.current?.abort(), [])

    const reset = () => {
        stopDemo()
        setIsTouched(false)
        setFiles(seedFiles)
        setProvider(createProvider())
        setRenderedProvider(undefined)
        setRevision(current => current + 1)
    }

    const play = async () => {
        stopDemo()
        const controller = new AbortController()
        demoController.current = controller
        selectTab('preview')
        setIsTouched(true)
        setDemoFrame({ step: 0, caption: demoSteps[0]?.say })
        if (hasPlayed || isEdited) {
            setFiles(seedFiles)
            setProvider(createProvider())
            setRenderedProvider(undefined)
            setRevision(current => current + 1)
        }
        setHasPlayed(true)
        try {
            await new Promise(resolve => window.setTimeout(resolve, 900))
            await playDemo({
                root: previewRef.current!,
                steps: demoSteps,
                signal: controller.signal,
                onFrame: frame => !controller.signal.aborted && setDemoFrame(current => ({ ...current, ...frame })),
            })
            if (!controller.signal.aborted) {
                setDemoFrame(undefined)
            }
        }
        catch (error) {
            if (!controller.signal.aborted) {
                setDemoError(error instanceof Error ? error.message : String(error))
            }
        }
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

    const onPreviewPointerDown = (event: React.PointerEvent) => {
        if (event.isTrusted && !isPlaying) {
            setIsTouched(true)
        }
    }

    const renderPreview = () => <div className={styles.preview} ref={element => { previewRef.current = element; setPreviewElement(element) }} onPointerDownCapture={onPreviewPointerDown}>
        <GridLivePreview key={revision} files={debouncedFiles} provider={provider} previewProps={props.previewProps} onError={setPreviewError} onProviderRendered={setRenderedProvider} />
    </div>

    const renderEditor = () => <>
        <GridCodeEditor key={revision} files={files} activeFile={activeFile} onChange={onFileChange} onActiveFileChange={setActiveFile} height={props.editorHeight} />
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
                    {demoFrame && <DemoCaption caption={demoFrame.caption ?? ''} step={demoFrame.step ?? 0} total={demoSteps.length} error={demoError} onStop={stopDemo} />}
                    {props.renderAbovePreview?.()}
                    {renderPreview()}
                </>
            case 'code':
                return renderEditor()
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
                {tabs.includes('data') && <PivotItem itemKey='data' headerText='Data' itemIcon='Database' />}
            </Pivot>
            <div className={styles.actions}>
                {demoSteps.length > 0 && <PrimaryButton
                    className={styles.play}
                    iconProps={{ iconName: isPlaying ? 'Stop' : 'Play' }}
                    text={isPlaying ? 'Stop' : hasPlayed ? 'Play again' : 'Play demo'}
                    title={isEdited ? 'Puts the example back as it was, then plays it' : 'Watch the example being used'}
                    onClick={() => isPlaying ? stopDemo() : play()} />}
                {props.assistant && <ActionButton iconProps={{ iconName: 'Lightbulb' }} text='Ask AI to change this' checked={isAssistantOpen} onClick={() => setIsAssistantOpen(open => !open)} />}
                {isEdited && <Text variant='small' className={styles.edited}>Edited</Text>}
                <ActionButton iconProps={{ iconName: 'Undo' }} text='Reset' title="Restore the example's code and data" onClick={reset} />
                <ActionButton iconProps={{ iconName: isCopied ? 'CheckMark' : 'Copy' }} text={isCopied ? 'Copied' : files.length > 1 ? 'Copy file' : 'Copy code'} onClick={copy} />
            </div>
        </div>
        {renderTab()}
        {isPlaying && demoFrame && <DemoCursor frame={demoFrame} />}
        {tab === 'preview' && props.demo?.highlights && <DemoHighlights root={previewElement} highlights={props.demo.highlights} hidden={isTouched || isPlaying} />}
        {tab !== 'preview' && syntaxError && <Text variant='small' className={styles.error}>{syntaxError}</Text>}
        {tab !== 'preview' && !syntaxError && previewError && <Text variant='small' className={styles.error}>The last preview failed: {previewError}</Text>}
        {/* hidden rather than unmounted, so closing keeps the conversation */}
        {props.assistant && <div className={styles.drawer} hidden={!isAssistantOpen} role='complementary' aria-label='AI assistant'>
                <AiAssistantPanel
                    files={files}
                    onFilesChange={replaceFiles}
                    previewError={previewError}
                    suggestions={props.assistant.suggestions}
                    knowledge={props.assistant.knowledge}
                    onClose={() => setIsAssistantOpen(false)} />
        </div>}
    </div>
}
