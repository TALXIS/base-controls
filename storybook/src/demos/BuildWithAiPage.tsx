import React from 'react'
import Editor from '@monaco-editor/react'
import { Dropdown, Icon, ITheme, mergeStyleSets, PrimaryButton, Text, useTheme } from '@fluentui/react'
import { baseEditorOptions, useMonacoTheme } from '../form/shared/monacoEditor'
import { storyHref, toStoryId } from './demo'
import { PageHeader } from '../guides/page-header'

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
        gap: 56,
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
    sectionTitle: {
        margin: 0,
        fontSize: 28,
        lineHeight: '1.2',
        fontWeight: 700,
        letterSpacing: '-0.01em',
    },
    sectionLead: {
        ...theme.fonts.large,
        color: theme.semanticColors.bodySubtext,
    },
    steps: {
        alignSelf: 'stretch',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
        alignItems: 'start',
        gap: 20,
    },
    step: {
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        padding: 24,
        borderRadius: 14,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        background: theme.semanticColors.bodyBackground,
        boxShadow: theme.effects.elevation4,
    },
    stepHead: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
    },
    stepNumber: {
        flex: '0 0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 32,
        height: 32,
        borderRadius: '50%',
        fontWeight: 700,
        color: theme.palette.white,
        background: theme.palette.themePrimary,
    },
    stepTitle: {
        ...theme.fonts.xLarge,
    },
    subtext: {
        color: theme.semanticColors.bodySubtext,
    },
    command: {
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 13,
        padding: '10px 14px',
        borderRadius: theme.effects.roundedCorner4,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        background: theme.palette.neutralLighterAlt,
        overflowX: 'auto',
        whiteSpace: 'pre',
    },
    prompts: {
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
    },
    prompt: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: 10,
    },
    promptIcon: {
        marginTop: 3,
        color: theme.palette.themePrimary,
    },
    picker: {
        minWidth: 320,
    },
    frame: {
        alignSelf: 'stretch',
        borderRadius: 14,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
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
    const [fileName, setFileName] = React.useState<string | undefined>(KNOWLEDGE[0]?.name)
    const file = KNOWLEDGE.find(candidate => candidate.name === fileName)

    return <div className={styles.root}>
        <PageHeader title='Build with AI' iconName='Robot' lead='Your coding agent builds with the library, not around it.' />

        <div className={styles.section}>
            <h2 className={styles.sectionTitle}>In your project</h2>
            <div className={styles.steps}>
                <div className={styles.step}>
                    <div className={styles.stepHead}><span className={styles.stepNumber}>1</span><Text className={styles.stepTitle}>Install</Text></div>
                    <code className={styles.command}>npm install @talxis/base-controls</code>
                </div>
                <div className={styles.step}>
                    <div className={styles.stepHead}><span className={styles.stepNumber}>2</span><Text className={styles.stepTitle}>Give your agent the manual</Text></div>
                    <code className={styles.command}>npx base-controls-agent</code>
                    <Text className={styles.subtext}>Works with Claude Code, Copilot, Cursor and Codex.</Text>
                </div>
                <div className={styles.step}>
                    <div className={styles.stepHead}><span className={styles.stepNumber}>3</span><Text className={styles.stepTitle}>Ask for what you need</Text></div>
                    <div className={styles.prompts}>
                        {EXAMPLE_PROMPTS.map(prompt => <div key={prompt} className={styles.prompt}>
                            <Icon iconName='Lightbulb' className={styles.promptIcon} />
                            <Text>{prompt}</Text>
                        </div>)}
                    </div>
                </div>
            </div>
        </div>

        <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Here in the docs</h2>
            <Text className={styles.sectionLead}>Ask AI on any example: copy the prompt, paste the reply. No key needed.</Text>
            <PrimaryButton iconProps={{ iconName: 'TestBeaker' }} text='Try it in the playground' href={storyHref(toStoryId('Playground', 'Playground'))} target='_top' />
        </div>

        <div className={styles.section}>
            <h2 className={styles.sectionTitle}>The knowledge base</h2>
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
    </div>
}
