import React from 'react'
import { ActionButton, DefaultButton, Dropdown, Icon, IconButton, ITheme, Link, mergeStyleSets, MessageBar, MessageBarButton, MessageBarType, PrimaryButton, Spinner, SpinnerSize, Text, TextField, useTheme } from '@fluentui/react'
import type { IGridExampleFile } from '../grid/GridLivePreview'
import { IAiMessage, streamAiAnswer } from './aiClient'
import { applyAiFiles, createAiHandoffPrompt, createAiSystemPrompt, createAiUserMessage, guessFileName, IAiKnowledgeTopic, parseAiReply } from './aiPrompt'
import { HANDOFF_CHATS, isLocalModel, useAiSettings } from './aiSettings'
import { AiSettingsDialog } from './AiSettingsDialog'

const getStyles = (theme: ITheme) => mergeStyleSets({
    root: {
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        minHeight: 0,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        borderRadius: 8,
        background: theme.semanticColors.bodyBackground,
        overflow: 'hidden',
    },
    header: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '6px 6px 6px 12px',
        borderBottom: `1px solid ${theme.semanticColors.bodyDivider}`,
    },
    title: {
        flex: 1,
        fontWeight: 600,
        display: 'flex',
        alignItems: 'center',
        gap: 6,
    },
    sparkle: {
        color: theme.palette.themePrimary,
    },
    conversation: {
        flex: 1,
        minHeight: 0,
        overflowY: 'auto',
        padding: 12,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
    },
    intro: {
        color: theme.semanticColors.bodySubtext,
    },
    suggestions: {
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
    },
    suggestion: {
        textAlign: 'left',
        height: 'auto',
        minHeight: 32,
        padding: '6px 12px',
        borderRadius: 16,
        '.ms-Button-label': {
            fontWeight: 400,
            lineHeight: 18,
        },
    },
    user: {
        alignSelf: 'flex-end',
        maxWidth: '90%',
        padding: '8px 12px',
        borderRadius: 12,
        background: theme.palette.themeLighter,
        color: theme.palette.neutralPrimary,
        whiteSpace: 'pre-wrap',
    },
    assistant: {
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        whiteSpace: 'pre-wrap',
        'code': {
            fontFamily: 'Consolas, Menlo, monospace',
            fontSize: 12,
            background: theme.palette.neutralLighter,
            padding: '0 3px',
            borderRadius: 3,
        },
    },
    files: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 4,
    },
    file: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        padding: '2px 8px',
        borderRadius: 10,
        fontSize: 12,
        background: theme.palette.neutralLighter,
        color: theme.palette.neutralSecondary,
    },
    composer: {
        borderTop: `1px solid ${theme.semanticColors.bodyDivider}`,
        padding: 8,
        display: 'flex',
        gap: 6,
        alignItems: 'flex-end',
    },
    input: {
        flex: 1,
    },
    handoff: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        padding: 12,
        borderRadius: 8,
        background: theme.palette.neutralLighterAlt,
    },
    step: {
        display: 'grid',
        gridTemplateColumns: '22px minmax(0, 1fr)',
        columnGap: 8,
        rowGap: 4,
        alignItems: 'start',
    },
    stepNumber: {
        width: 22,
        height: 22,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 12,
        fontWeight: 600,
        color: theme.palette.white,
        background: theme.palette.themePrimary,
    },
    stepDone: {
        background: theme.palette.green,
    },
    stepBody: {
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        minWidth: 0,
        whiteSpace: 'normal',
    },
    stepTitle: {
        fontWeight: 600,
        lineHeight: 22,
    },
    handoffLinks: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        columnGap: 12,
        '.ms-Button': {
            height: 24,
            padding: 0,
        },
    },
    hint: {
        color: theme.semanticColors.bodySubtext,
    },
    pending: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        padding: 12,
        borderRadius: 8,
        border: `1px solid ${theme.palette.themeLight}`,
        background: theme.palette.themeLighterAlt,
    },
    snippet: {
        margin: 0,
        padding: '4px 8px',
        borderRadius: 4,
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 12,
        whiteSpace: 'pre',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        background: theme.palette.neutralLighter,
    },
    pendingActions: {
        display: 'flex',
        gap: 8,
    },
})

interface ITurn {
    request: string
    message: string
    reply: string
    status: 'streaming' | 'awaiting-reply' | 'done' | 'failed' | 'stopped'
    error?: string
    filesBefore?: IGridExampleFile[]
    isUndone?: boolean
    /** What the reader pastes into their chat. */
    prompt?: string
    isPromptCopied?: boolean
    /** The names of the files the reply wrote. */
    written?: string[]
}

interface IPendingCode {
    reply: string
    blocks: { code: string, target: string }[]
    /** Whether the code was pasted where the reader types a request. */
    isFromComposer: boolean
}

const PASTED_REQUEST = 'Pasted a reply'

export interface IAiAssistantPanelProps {
    files: IGridExampleFile[]
    onFilesChange: (files: IGridExampleFile[]) => void
    /** The preview's current compile or render error. */
    previewError: string | null
    /** Requests offered before the conversation starts. */
    suggestions?: string[]
    /** The reference files the model reads; all of them when omitted. */
    knowledge?: IAiKnowledgeTopic[]
    onClose?: () => void
}

const renderInline = (text: string) => text.split(/(`[^`]+`)/).map((part, index) => part.startsWith('`') && part.endsWith('`')
    ? <code key={index}>{part.slice(1, -1)}</code>
    : <React.Fragment key={index}>{part.replace(/\*\*(.+?)\*\*/g, '$1')}</React.Fragment>)

const copyText = async (text: string) => {
    try {
        await navigator.clipboard.writeText(text)
        return true
    } catch {
        const area = document.createElement('textarea')
        area.value = text
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        try {
            return document.execCommand('copy')
        } catch {
            return false
        } finally {
            area.remove()
        }
    }
}

const describeSize = (prompt: string) => `about ${Math.max(1, Math.round(prompt.length / 4000))}k tokens`

/** A chat that rewrites the example's files from what the reader asks. */
export const AiAssistantPanel = (props: IAiAssistantPanelProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const [settings] = useAiSettings()
    const [isSettingsOpen, setIsSettingsOpen] = React.useState(false)
    const [turns, setTurns] = React.useState<ITurn[]>([])
    const [draft, setDraft] = React.useState('')
    const [pastedReply, setPastedReply] = React.useState('')
    const [pending, setPending] = React.useState<IPendingCode | null>(null)
    const abortRef = React.useRef<AbortController>()
    const filesRef = React.useRef(props.files)
    filesRef.current = props.files
    const conversationRef = React.useRef<HTMLDivElement>(null)
    const system = React.useMemo(() => createAiSystemPrompt(props.knowledge), [props.knowledge?.join()])
    const lastTurn = turns[turns.length - 1]
    const isStreaming = lastTurn?.status === 'streaming'
    const isLocal = isLocalModel(settings)
    //the reader's chat has the rules and knowledge once it has answered
    const isNewChat = !turns.some(turn => turn.status === 'done' && turn.prompt)
    const showsFixOffer = !!props.previewError && !!lastTurn?.filesBefore && !lastTurn.isUndone && !isStreaming

    React.useEffect(() => {
        conversationRef.current?.scrollTo({ top: conversationRef.current.scrollHeight })
    }, [turns])

    React.useEffect(() => () => abortRef.current?.abort(), [])

    const updateLastTurn = (changes: Partial<ITurn>) => setTurns(current => current.map((turn, index) => index === current.length - 1 ? { ...turn, ...changes } : turn))

    const applyReply = (reply: string, extraFiles: IGridExampleFile[] = []) => {
        const written = [...parseAiReply(reply).files, ...extraFiles]
        const filesBefore = filesRef.current
        if (written.length > 0) {
            props.onFilesChange(applyAiFiles(filesBefore, written))
        }
        const result: Partial<ITurn> = { reply, status: 'done', written: written.map(file => file.name), filesBefore: written.length > 0 ? filesBefore : undefined }
        setTurns(current => {
            const last = current[current.length - 1]
            return last && (last.status === 'awaiting-reply' || last.status === 'streaming')
                ? [...current.slice(0, -1), { ...last, ...result }]
                : [...current, { request: PASTED_REQUEST, message: '', ...result } as ITurn]
        })
    }

    const finish = (reply: string) => applyReply(reply)

    //code without a file name waits for the reader to say where it goes
    const receiveReply = (reply: string, isFromComposer = false) => {
        const parsed = parseAiReply(reply)
        if (parsed.files.length === 0 && parsed.unnamed.length > 0) {
            setPending({ reply, isFromComposer, blocks: parsed.unnamed.map(code => ({ code, target: guessFileName(code, filesRef.current) })) })
            return
        }
        setPending(null)
        applyReply(reply)
    }

    const applyPending = () => {
        if (pending) {
            setPending(null)
            applyReply(pending.reply, pending.blocks.map(block => ({ name: block.target, code: block.code })))
        }
    }

    const cancelPending = () => {
        if (pending?.isFromComposer) {
            setDraft(current => current + pending.reply)
        }
        setPending(null)
    }

    const copyPrompt = async (prompt: string) => {
        const isPromptCopied = await copyText(prompt)
        updateLastTurn({ prompt, isPromptCopied })
    }

    const handOff = (text: string, message: string) => {
        const prompt = createAiHandoffPrompt({ request: text, files: filesRef.current, previewError: props.previewError, topics: props.knowledge, isNewChat })
        setPastedReply('')
        setTurns(current => [...current.filter(turn => turn.status !== 'awaiting-reply'), { request: text, message, reply: '', status: 'awaiting-reply', prompt }])
        copyPrompt(prompt)
    }

    const stream = async (text: string, message: string) => {
        const history: IAiMessage[] = turns
            .filter(turn => turn.status === 'done')
            .flatMap(turn => [{ role: 'user' as const, content: turn.message }, { role: 'assistant' as const, content: turn.reply }])
        setTurns(current => [...current, { request: text, message, reply: '', status: 'streaming' }])
        const controller = new AbortController()
        abortRef.current = controller
        try {
            finish(await streamAiAnswer({
                settings,
                system,
                messages: [...history, { role: 'user', content: message }],
                signal: controller.signal,
                onText: textSoFar => updateLastTurn({ reply: textSoFar }),
            }))
        } catch (error) {
            const isStopped = (error as Error).name === 'AbortError'
            updateLastTurn({ status: isStopped ? 'stopped' : 'failed', error: isStopped ? undefined : (error as Error).message })
        }
    }

    const send = (request: string) => {
        const text = request.trim()
        if (!text || isStreaming) {
            return
        }
        setDraft('')
        const message = createAiUserMessage(text, filesRef.current, props.previewError)
        if (isLocal) {
            stream(text, message)
        }
        else {
            handOff(text, message)
        }
    }

    const applyPastedReply = (reply: string) => {
        if (reply.trim()) {
            setPastedReply('')
            receiveReply(reply)
        }
    }

    const isReply = (text: string) => {
        const parsed = parseAiReply(text)
        return parsed.files.length > 0 || parsed.unnamed.length > 0
    }

    const onReplyPaste = (event: React.ClipboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const reply = event.clipboardData.getData('text')
        if (isReply(reply)) {
            event.preventDefault()
            applyPastedReply(reply)
        }
    }

    const onComposerPaste = (event: React.ClipboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const reply = event.clipboardData.getData('text')
        if (!draft.trim() && isReply(reply)) {
            event.preventDefault()
            receiveReply(reply, true)
        }
    }

    const undo = (turnIndex: number) => {
        const turn = turns[turnIndex]
        if (turn.filesBefore) {
            props.onFilesChange(turn.filesBefore)
            setTurns(current => current.map((candidate, index) => index === turnIndex ? { ...candidate, isUndone: true } : candidate))
        }
    }

    //Storybook reads single keys typed on the page as its shortcuts
    const stopShortcuts = (event: React.KeyboardEvent) => event.stopPropagation()

    const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        stopShortcuts(event)
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault()
            send(draft)
        }
    }

    const renderStep = (number: number, title: React.ReactNode, children: React.ReactNode, isDone = false) => <div className={styles.step}>
        <span className={`${styles.stepNumber} ${isDone ? styles.stepDone : ''}`}>{isDone ? <Icon iconName='CheckMark' /> : number}</span>
        <div className={styles.stepBody}>
            <Text className={styles.stepTitle}>{title}</Text>
            {children}
        </div>
    </div>

    const renderHandoff = (turn: ITurn) => <div className={styles.handoff}>
        {renderStep(1, turn.isPromptCopied ? `Prompt copied, ${describeSize(turn.prompt!)}` : 'Copy this prompt', <>
            {!turn.isPromptCopied && <TextField multiline readOnly rows={4} value={turn.prompt} onFocus={event => event.currentTarget.select()} onKeyDown={stopShortcuts} />}
            <Text variant='small' className={styles.hint}>
                {isNewChat ? 'It holds your request, the code and the library\'s manual.' : 'It holds your request and the code.'}
            </Text>
            <div className={styles.handoffLinks}>
                <ActionButton iconProps={{ iconName: 'Copy' }} text='Copy again' onClick={() => copyPrompt(turn.prompt!)} />
                {!isNewChat && <ActionButton
                    iconProps={{ iconName: 'Page' }}
                    text='Copy for a new chat'
                    onClick={() => copyPrompt(createAiHandoffPrompt({ request: turn.request, files: filesRef.current, previewError: props.previewError, topics: props.knowledge, isNewChat: true }))} />}
            </div>
        </>, turn.isPromptCopied)}
        {renderStep(2, isNewChat ? 'Paste it into a new chat' : 'Paste it into the same chat as before', <div className={styles.handoffLinks}>
            {HANDOFF_CHATS.map(chat => <Link key={chat.href} href={chat.href} target='_blank' rel='noopener noreferrer'>Open {chat.text}</Link>)}
            <Text variant='small' className={styles.hint}>or any AI chat you use</Text>
        </div>)}
        {renderStep(3, 'Paste its whole reply here', <>
            <TextField
                multiline
                rows={3}
                value={pastedReply}
                placeholder="Use the chat's copy button under its answer. The code updates as soon as you paste."
                onChange={(_event, value) => setPastedReply(value ?? '')}
                onPaste={onReplyPaste}
                onKeyDown={stopShortcuts} />
            {pastedReply.trim() && <div>
                <PrimaryButton text='Apply the reply' onClick={() => applyPastedReply(pastedReply)} />
            </div>}
        </>)}
    </div>

    const firstLine = (code: string) => code.split('\n').find(line => line.trim() && !line.trim().startsWith('import ')) ?? code.split('\n')[0]

    const renderPending = (code: IPendingCode) => {
        const names = [...new Set([...props.files.map(file => file.name), ...code.blocks.map(block => block.target)])]
        return <div className={styles.pending}>
            <Text className={styles.stepTitle}>{code.blocks.length === 1 ? 'Which file is this code?' : 'Which files is this code?'}</Text>
            <Text variant='small' className={styles.hint}>The reply does not name its files. Check the guess, then apply.</Text>
            {code.blocks.map((block, index) => <div key={index}>
                <pre className={styles.snippet}>{firstLine(block.code)}</pre>
                <Dropdown
                    ariaLabel='File'
                    selectedKey={block.target}
                    options={names.map(name => ({ key: name, text: props.files.some(file => file.name === name) ? name : `${name} (new file)` }))}
                    onChange={(_event, option) => setPending({ ...code, blocks: code.blocks.map((candidate, candidateIndex) => candidateIndex === index ? { ...candidate, target: String(option!.key) } : candidate) })} />
            </div>)}
            <div className={styles.pendingActions}>
                <PrimaryButton text='Apply' onClick={applyPending} />
                <DefaultButton text='Cancel' onClick={cancelPending} />
            </div>
        </div>
    }

    const renderTurn = (turn: ITurn, index: number) => {
        const reply = parseAiReply(turn.reply)
        const isLast = index === turns.length - 1
        const written = turn.written ?? reply.files.map(file => file.name)
        return <React.Fragment key={index}>
            <div className={styles.user}>{turn.request}</div>
            <div className={styles.assistant}>
                {turn.status === 'awaiting-reply' && renderHandoff(turn)}
                {reply.text && <Text>{renderInline(reply.text)}</Text>}
                {(written.length > 0 || reply.writingFile) && <div className={styles.files}>
                    {written.map(name => <span key={name} className={styles.file}><Icon iconName={turn.isUndone ? 'Undo' : 'CheckMark'} />{name}</span>)}
                    {reply.writingFile && <span className={styles.file}><Spinner size={SpinnerSize.xSmall} />Writing {reply.writingFile}…</span>}
                </div>}
                {turn.status === 'done' && written.length === 0 && turn.request === PASTED_REQUEST && <Text variant='small' className={styles.intro}>The reply had no code to apply.</Text>}
                {turn.status === 'streaming' && !reply.text && !reply.writingFile && <Spinner size={SpinnerSize.small} label='Thinking…' labelPosition='right' styles={{ root: { justifyContent: 'flex-start' } }} />}
                {turn.status === 'failed' && <MessageBar messageBarType={MessageBarType.error} isMultiline actions={<div>
                    <MessageBarButton onClick={() => send(turn.request)}>Try again</MessageBarButton>
                    <MessageBarButton onClick={() => setIsSettingsOpen(true)}>Settings</MessageBarButton>
                </div>}>{turn.error}</MessageBar>}
                {turn.status === 'stopped' && <Text variant='small' className={styles.intro}>Stopped.</Text>}
                {turn.filesBefore && !turn.isUndone && isLast && !isStreaming && <div>
                    <ActionButton iconProps={{ iconName: 'Undo' }} text='Undo this change' onClick={() => undo(index)} />
                </div>}
            </div>
        </React.Fragment>
    }

    return <div className={styles.root}>
        <div className={styles.header}>
            <Text className={styles.title}><Icon iconName='Lightbulb' className={styles.sparkle} />Ask AI to change this</Text>
            {turns.length > 0 && <IconButton iconProps={{ iconName: 'Broom' }} title='Start a new conversation' disabled={isStreaming} onClick={() => setTurns([])} />}
            <IconButton iconProps={{ iconName: 'Settings' }} title='How the assistant answers' onClick={() => setIsSettingsOpen(true)} />
            {props.onClose && <IconButton iconProps={{ iconName: 'ChromeClose' }} title='Close' onClick={props.onClose} />}
        </div>
        <div className={styles.conversation} ref={conversationRef}>
            {turns.length === 0 && <>
                <Text className={styles.intro}>
                    {isLocal
                        ? `Describe what you want and ${settings.model} rewrites the code. The preview updates as soon as it answers.`
                        : 'Pick a suggestion or describe a change. You get a prompt to paste into the AI chat you use, such as Claude or ChatGPT. Paste its reply into the box below and the code updates. No key or sign-in.'}
                </Text>
                {(props.suggestions?.length ?? 0) > 0 && <div className={styles.suggestions}>
                    {props.suggestions!.map(suggestion => <DefaultButton key={suggestion} className={styles.suggestion} text={suggestion} onClick={() => send(suggestion)} />)}
                </div>}
            </>}
            {turns.map(renderTurn)}
            {pending && renderPending(pending)}
            {showsFixOffer && <MessageBar messageBarType={MessageBarType.warning} isMultiline actions={<MessageBarButton onClick={() => send('The preview fails. Fix it.')}>Fix it</MessageBarButton>}>
                The preview fails: {props.previewError}
            </MessageBar>}
        </div>
        <div className={styles.composer}>
            <TextField
                className={styles.input}
                multiline
                autoAdjustHeight
                rows={1}
                resizable={false}
                value={draft}
                placeholder='Describe a change, or paste an AI reply'
                onChange={(_event, value) => setDraft(value ?? '')}
                onPaste={onComposerPaste}
                onKeyDown={onKeyDown} />
            {isStreaming
                ? <DefaultButton iconProps={{ iconName: 'CircleStopSolid' }} text='Stop' onClick={() => abortRef.current?.abort()} />
                : <PrimaryButton iconProps={{ iconName: isLocal ? 'Send' : 'Copy' }} text={isLocal ? 'Send' : 'Get prompt'} disabled={!draft.trim()} onClick={() => send(draft)} />}
        </div>
        <AiSettingsDialog isOpen={isSettingsOpen} onDismiss={() => setIsSettingsOpen(false)} />
    </div>
}
