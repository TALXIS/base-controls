import React from 'react'
import Editor from '@monaco-editor/react'
import { Dropdown, Icon, IconButton, ITheme, mergeStyleSets, PrimaryButton, Text, useTheme } from '@fluentui/react'
import { baseEditorOptions, useMonacoTheme } from '../form/shared/monacoEditor'
import { storyHref, toStoryId } from './demo'
import { PageHeader } from '../guides/page-header'
import { ChatApps } from './chat-apps'

const SKILL = import.meta.glob('../../../agent/SKILL.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const REFERENCES = import.meta.glob('../../../agent/references/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

const KNOWLEDGE: { name: string, text: string }[] = [
    ...Object.values(SKILL).map(text => ({ name: 'SKILL.md', text })),
    ...Object.entries(REFERENCES).sort(([a], [b]) => a.localeCompare(b)).map(([path, text]) => ({ name: path.split('/').pop()!, text })),
]

const getStyles = (theme: ITheme) => mergeStyleSets({
    root: {
        maxWidth: 1200,
        margin: '0 auto',
        padding: '40px 24px 80px',
        display: 'flex',
        flexDirection: 'column',
        gap: 40,
        color: theme.semanticColors.bodyText,
        '@media (max-width: 640px)': {
            padding: '16px 12px 48px',
            gap: 40,
        },
    },
    section: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 16,
    },
    sectionHead: {
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
    },
    sectionTitle: {
        margin: 0,
        ...theme.fonts.large,
        lineHeight: '1.3',
        fontWeight: 600,
    },
    sectionLead: {
        ...theme.fonts.medium,
        color: theme.semanticColors.bodyText,
    },
    tile: {
        alignSelf: 'stretch',
        borderRadius: 12,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        background: theme.semanticColors.bodyBackground,
        boxShadow: theme.effects.elevation4,
        overflow: 'hidden',
    },
    list: {
        margin: 0,
        padding: 0,
        listStyle: 'none',
    },
    step: {
        display: 'grid',
        gridTemplateColumns: '32px 220px minmax(0, 1fr)',
        alignItems: 'center',
        columnGap: 16,
        rowGap: 8,
        padding: '16px 20px',
        selectors: {
            ':not(:first-child)': { borderTop: `1px solid ${theme.semanticColors.bodyDivider}` },
        },
        '@media (max-width: 760px)': {
            gridTemplateColumns: '32px minmax(0, 1fr)',
        },
    },
    stepNumber: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 28,
        height: 28,
        borderRadius: '50%',
        fontWeight: 600,
        color: theme.palette.white,
        background: theme.palette.themePrimary,
    },
    stepTitle: {
        ...theme.fonts.mediumPlus,
        fontWeight: 600,
    },
    stepBody: {
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        minWidth: 0,
        '@media (max-width: 760px)': {
            gridColumn: '2',
        },
    },
    command: {
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        maxWidth: 560,
        padding: '0 0 0 12px',
        borderRadius: theme.effects.roundedCorner4,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        background: theme.palette.neutralLighterAlt,
    },
    commandText: {
        flex: 1,
        overflowX: 'auto',
        whiteSpace: 'pre',
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 13,
    },
    prompts: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
        gap: '8px 24px',
        margin: 0,
        padding: 0,
        listStyle: 'none',
    },
    prompt: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: 8,
    },
    promptIcon: {
        marginTop: 3,
        color: theme.palette.themePrimary,
    },
    strip: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 16,
        padding: '16px 20px',
    },
    stripText: {
        flex: 1,
        minWidth: 240,
    },
    fileBar: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '8px 12px',
        borderBottom: `1px solid ${theme.semanticColors.bodyDivider}`,
        background: theme.palette.neutralLighterAlt,
    },
    picker: {
        minWidth: 260,
    },
})

const INSTALL = 'npm install @talxis/frontend'

const Command = (props: { text: string }) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const [isCopied, setIsCopied] = React.useState(false)
    const copy = async () => {
        await navigator.clipboard?.writeText(props.text)
        setIsCopied(true)
        window.setTimeout(() => setIsCopied(false), 1500)
    }
    return <div className={styles.command}>
        <code className={styles.commandText}>{props.text}</code>
        <IconButton iconProps={{ iconName: isCopied ? 'CheckMark' : 'Copy' }} title='Copy' ariaLabel={`Copy ${props.text}`} onClick={copy} />
    </div>
}

const EXAMPLE_PROMPTS = [
    'Add a deals list with views for open and won deals, inline editing and a total under the amount.',
    'Lock every closed deal in the grid so nobody can edit it, and grey its row out.',
    'Write a grid module that highlights rows whose due date has passed, and add it to the tasks grid.',
    'Draw the customers on a map with pins in the colour of their segment.',
    'Translate the whole UI into Czech.',
]

/** How to give coding agents the knowledge base, and how to connect the docs assistant. */
export const BuildWithAiPage = () => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const monacoTheme = useMonacoTheme()
    const [fileName, setFileName] = React.useState<string | undefined>(KNOWLEDGE[0]?.name)
    const file = KNOWLEDGE.find(candidate => candidate.name === fileName)

    return <div className={styles.root}>
        <PageHeader title='Build with AI' lead='The package ships its own manual for AI, so your agent builds with the library, not around it.' />

        <section className={styles.section} aria-label='One request, one app'>
            <div className={styles.sectionHead}>
                <h2 className={styles.sectionTitle}>One request, one app</h2>
                <Text className={styles.sectionLead}>A chat wrote each of these from one sentence and this manual. Nobody touched the code.</Text>
            </div>
            <ChatApps />
            <div className={`${styles.tile} ${styles.strip}`}>
                <Text className={styles.stripText}>Say what you want, copy the prompt into any AI chat, paste its reply back. No key needed.</Text>
                <PrimaryButton iconProps={{ iconName: 'TestBeaker' }} text='Try your own in the playground' onClick={() => window.open(storyHref(toStoryId('Playground', 'Playground')), '_top')} />
            </div>
        </section>

        <section className={styles.section} aria-label='In your project'>
            <h2 className={styles.sectionTitle}>In your project</h2>
            <ol className={`${styles.tile} ${styles.list}`}>
                <li className={styles.step}>
                    <span className={styles.stepNumber}>1</span>
                    <Text className={styles.stepTitle}>Install</Text>
                    <div className={styles.stepBody}><Command text={INSTALL} /></div>
                </li>
                <li className={styles.step}>
                    <span className={styles.stepNumber}>2</span>
                    <Text className={styles.stepTitle}>Give your agent the manual</Text>
                    <div className={styles.stepBody}>
                        <Command text='npx talxis-frontend-agent' />
                        <Text>Works with Claude Code, Copilot, Cursor and Codex.</Text>
                    </div>
                </li>
                <li className={styles.step}>
                    <span className={styles.stepNumber}>3</span>
                    <Text className={styles.stepTitle}>Ask for what you need</Text>
                    <ul className={`${styles.stepBody} ${styles.prompts}`}>
                        {EXAMPLE_PROMPTS.map(prompt => <li key={prompt} className={styles.prompt}>
                            <Icon iconName='Lightbulb' className={styles.promptIcon} />
                            <Text>{prompt}</Text>
                        </li>)}
                    </ul>
                </li>
            </ol>
        </section>


        <section className={styles.section} aria-label='The knowledge base'>
            <h2 className={styles.sectionTitle}>The knowledge base</h2>
            <div className={styles.tile}>
                <div className={styles.fileBar}>
                    <Icon iconName='TextDocument' />
                    <Dropdown
                        className={styles.picker}
                        ariaLabel='File'
                        selectedKey={fileName}
                        options={KNOWLEDGE.map(candidate => ({ key: candidate.name, text: candidate.name }))}
                        onChange={(_event, option) => setFileName(option && String(option.key))} />
                </div>
                <Editor height='560px' language='markdown' value={file?.text ?? ''} theme={monacoTheme} options={{ ...baseEditorOptions, readOnly: true, domReadOnly: true, lineNumbers: 'off', padding: { top: 12, bottom: 12 } }} />
            </div>
        </section>
    </div>
}
