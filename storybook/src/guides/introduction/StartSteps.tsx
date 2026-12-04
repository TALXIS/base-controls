import React from 'react'
import { ActionButton, ITheme, mergeStyleSets, Stack, Text, useTheme } from '@fluentui/react'
import { createProjectFiles, IProjectFile } from '../../demos/project'

interface IStep {
    label: string
    why: string
    /** The files the step adds. */
    files: string[]
    /** The line that matters, shown without opening the file. */
    line: string
}

const STEPS: IStep[] = [
    { label: 'Pin the versions', why: 'React 17, Fluent UI 8.121.5', files: ['package.json'], line: 'npm install' },
    { label: 'Add the type packages', why: 'Column types use them', files: ['tsconfig.json'], line: '"types": ["powerapps-component-framework", "xrm"]' },
    { label: 'A plain Vite page', why: 'Nothing special', files: ['vite.config.ts', 'index.html'], line: 'plugins: [react()]' },
    { label: 'Wrap it in App', why: 'Context, state, theme, words and icons in one', files: ['src/main.tsx'], line: '<App><GridExample /></App>' },
    { label: 'Your first control', why: 'Live below: edit it', files: ['src/GridExample.tsx'], line: '<DatasetControl onLoad={loadDeals}>' },
    { label: 'Run it', why: 'Opens on localhost', files: [], line: 'npm run dev' },
]

const FIRST_CONTROL = 'src/GridExample.tsx'

const getStyles = (theme: ITheme) => mergeStyleSets({
    label: {
        ...theme.fonts.large,
        fontWeight: 600,
    },
    subtext: {
        color: theme.semanticColors.bodySubtext,
    },
    file: {
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 12,
        color: theme.semanticColors.bodySubtext,
    },
    line: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
        paddingLeft: 12,
        borderRadius: theme.effects.roundedCorner2,
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 13,
        background: theme.palette.neutralLighter,
        overflowX: 'auto',
        whiteSpace: 'pre',
    },
    code: {
        margin: 0,
        padding: '12px 16px',
        borderRadius: theme.effects.roundedCorner2,
        maxHeight: 360,
        overflow: 'auto',
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 12,
        lineHeight: 18,
        background: theme.palette.neutralLighterAlt,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
    },
})

export interface IStartStepsProps {
    /** The code of the first control, as `src/GridExample.tsx`. */
    firstList: string
    /** Draws the first control live under its step. */
    renderFirstList: () => React.ReactNode
}

/** Numbered steps from an empty folder to a running app, each with the file it adds. */
export const StartSteps = (props: IStartStepsProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const files = React.useMemo(() => createProjectFiles({ name: 'my-app', files: [{ name: 'GridExample.tsx', code: props.firstList }] }), [props.firstList])
    const [openStep, setOpenStep] = React.useState<string>()
    const [copied, setCopied] = React.useState<string>()

    const copy = async (key: string, text: string) => {
        await navigator.clipboard?.writeText(text)
        setCopied(key)
        window.setTimeout(() => setCopied(current => current === key ? undefined : current), 1500)
    }

    const renderFile = (file: IProjectFile) => <Stack key={file.name}>
        <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8 }}>
            <Text className={styles.file}>{file.name}</Text>
            <ActionButton iconProps={{ iconName: copied === file.name ? 'CheckMark' : 'Copy' }} text={copied === file.name ? 'Copied' : 'Copy'} onClick={() => copy(file.name, file.code)} />
        </Stack>
        <pre className={styles.code}>{file.code}</pre>
    </Stack>

    return <Stack tokens={{ childrenGap: 28 }}>
        {STEPS.map((step, index) => {
            const stepFiles = files.filter(file => step.files.includes(file.name))
            const isOpen = openStep === step.label
            const lineKey = `line-${index}`
            const isFirstControl = step.files[0] === FIRST_CONTROL
            return <Stack key={step.label} tokens={{ childrenGap: 8 }}>
                <Stack horizontal wrap verticalAlign='baseline' tokens={{ childrenGap: 12 }}>
                    <Text className={styles.label}>{index + 1}. {step.label}</Text>
                    <Text className={styles.subtext}>{step.why}</Text>
                    {step.files.map(name => <Text key={name} className={styles.file}>{name}</Text>)}
                </Stack>
                <div className={styles.line}>
                    <span>{step.line}</span>
                    <ActionButton iconProps={{ iconName: copied === lineKey ? 'CheckMark' : 'Copy' }} ariaLabel='Copy the line' onClick={() => copy(lineKey, step.line)} />
                </div>
                {stepFiles.length > 0 && !isFirstControl && <Stack horizontalAlign='start'>
                    <ActionButton iconProps={{ iconName: isOpen ? 'ChevronUp' : 'ChevronDown' }} text={isOpen ? 'Hide the file' : stepFiles.length > 1 ? 'Show the files' : 'Show the file'} onClick={() => setOpenStep(isOpen ? undefined : step.label)} />
                </Stack>}
                {isOpen && stepFiles.map(renderFile)}
                {isFirstControl && props.renderFirstList()}
            </Stack>
        })}
    </Stack>
}
