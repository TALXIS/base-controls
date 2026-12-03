import React from 'react'
import Editor from '@monaco-editor/react'
import { DefaultButton, Dropdown, ITheme, mergeStyleSets, PrimaryButton, Text, useTheme } from '@fluentui/react'
import { baseEditorOptions, useMonacoTheme } from '../form/shared/monacoEditor'
import { AiSettingsDialog } from '../ai/AiSettingsDialog'
import { isLocalModel, useAiSettings } from '../ai/aiSettings'
import { storyHref, toStoryId } from './demo'

const SKILL = import.meta.glob('../../../agent/SKILL.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const REFERENCES = import.meta.glob('../../../agent/references/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

const KNOWLEDGE: { name: string, text: string }[] = [
    ...Object.values(SKILL).map(text => ({ name: 'SKILL.md', text })),
    ...Object.entries(REFERENCES).sort(([a], [b]) => a.localeCompare(b)).map(([path, text]) => ({ name: path.split('/').pop()!, text })),
]

const getStyles = (theme: ITheme) => mergeStyleSets({
    root: {
        maxWidth: 1100,
        margin: '0 auto',
        padding: '40px 24px 64px',
        display: 'flex',
        flexDirection: 'column',
        gap: 40,
        color: theme.semanticColors.bodyText,
        '@media (max-width: 640px)': {
            padding: '24px 16px 48px',
        },
    },
    title: {
        margin: 0,
        fontSize: 36,
        fontWeight: 700,
    },
    lead: {
        fontSize: 17,
        lineHeight: 26,
        color: theme.semanticColors.bodySubtext,
        maxWidth: 760,
    },
    section: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 600,
    },
    steps: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        alignItems: 'start',
        gap: 16,
    },
    actions: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8,
    },
    step: {
        padding: 20,
        borderRadius: 12,
        background: theme.palette.neutralLighterAlt,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
    },
    command: {
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 13,
        padding: '8px 12px',
        borderRadius: 6,
        background: theme.palette.neutralLight,
        overflowX: 'auto',
        whiteSpace: 'pre',
    },
    prompts: {
        margin: 0,
        paddingLeft: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
    },
    picker: {
        maxWidth: 320,
    },
    frame: {
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        borderRadius: 6,
        overflow: 'hidden',
    },
})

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
    const [settings] = useAiSettings()
    const [isSettingsOpen, setIsSettingsOpen] = React.useState(false)
    const [fileName, setFileName] = React.useState<string | undefined>(KNOWLEDGE[0]?.name)
    const file = KNOWLEDGE.find(candidate => candidate.name === fileName)

    return <div className={styles.root}>
        <div className={styles.section}>
            <h1 className={styles.title}>Build with AI</h1>
            <Text className={styles.lead}>
                The package ships a knowledge base for coding agents: every control, its props, slots, hooks and modules, with recipes and the mistakes to avoid. Your agent reads it and builds with the library instead of writing its own grids and forms.
            </Text>
        </div>

        <div className={styles.section}>
            <Text className={styles.sectionTitle}>In your project</Text>
            <div className={styles.steps}>
                <div className={styles.step}>
                    <Text variant='large'>1. Install</Text>
                    <code className={styles.command}>npm install @talxis/base-controls</code>
                </div>
                <div className={styles.step}>
                    <Text variant='large'>2. Give your agent the manual</Text>
                    <code className={styles.command}>npx base-controls-agent</code>
                    <Text>Adds the knowledge base as a Claude Code skill in <code>.claude/skills/base-controls</code>, and a section in <code>AGENTS.md</code> that points Copilot, Cursor and Codex at it.</Text>
                </div>
                <div className={styles.step}>
                    <Text variant='large'>3. Ask for what you need</Text>
                    <ul className={styles.prompts}>
                        {EXAMPLE_PROMPTS.map(prompt => <li key={prompt}><Text>{prompt}</Text></li>)}
                    </ul>
                </div>
            </div>
        </div>

        <div className={styles.section}>
            <Text className={styles.sectionTitle}>Here in the docs</Text>
            <Text>Every demo and the playground have an assistant that rewrites the running code from what you ask. It gives you a prompt with this knowledge base and your code for the AI chat you already use, and applies the reply you paste back. No key, no sign-in, nothing sent from the page. With Ollama or LM Studio on your computer, it can also ask a local model directly.</Text>
            <div className={styles.actions}>
                <PrimaryButton iconProps={{ iconName: 'TestBeaker' }} text='Try it in the playground' href={storyHref(toStoryId('Playground', 'Playground'))} target='_top' />
                <DefaultButton
                    iconProps={{ iconName: 'Settings' }}
                    text={isLocalModel(settings) ? `Local model: ${settings.model}` : 'Use a model on your computer'}
                    onClick={() => setIsSettingsOpen(true)} />
            </div>
        </div>

        <div className={styles.section}>
            <Text className={styles.sectionTitle}>The knowledge base</Text>
            <Text>What your agent reads, file by file.</Text>
            <Dropdown
                className={styles.picker}
                label='File'
                selectedKey={fileName}
                options={KNOWLEDGE.map(candidate => ({ key: candidate.name, text: candidate.name }))}
                onChange={(_event, option) => setFileName(option && String(option.key))} />
            <div className={styles.frame}>
                <Editor height='560px' language='markdown' value={file?.text ?? ''} theme={monacoTheme} options={{ ...baseEditorOptions, readOnly: true, domReadOnly: true, lineNumbers: 'off', padding: { top: 12, bottom: 12 } }} />
            </div>
        </div>

        <AiSettingsDialog isOpen={isSettingsOpen} onDismiss={() => setIsSettingsOpen(false)} />
    </div>
}
