import React from 'react'
import { ActionButton, ITheme, mergeStyleSets, Text, useTheme } from '@fluentui/react'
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
    { label: 'Icons and root providers', why: 'PcfContextProvider, AppThemeProvider', files: ['src/main.tsx'], line: 'initializeIcons()' },
    { label: 'Your first control', why: 'Live below: edit it', files: ['src/GridExample.tsx'], line: '<DatasetControl onLoad={loadDeals}>' },
    { label: 'Run it', why: 'Opens on localhost', files: [], line: 'npm run dev' },
]

const getStyles = (theme: ITheme) => mergeStyleSets({
    root: {
        margin: 0,
        padding: 0,
        listStyle: 'none',
        display: 'flex',
        flexDirection: 'column',
        counterReset: 'step',
    },
    step: {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        padding: '0 0 24px 52px',
        counterIncrement: 'step',
        selectors: {
            '::before': {
                content: 'counter(step)',
                position: 'absolute',
                left: 0,
                top: 0,
                width: 36,
                height: 36,
                lineHeight: '36px',
                borderRadius: '50%',
                textAlign: 'center',
                fontSize: 16,
                fontWeight: 700,
                color: theme.palette.white,
                background: `linear-gradient(135deg, ${theme.palette.themeDark}, ${theme.palette.themePrimary})`,
                boxShadow: theme.effects.elevation4,
            },
            '::after': {
                content: '""',
                position: 'absolute',
                left: 17,
                top: 40,
                bottom: 4,
                width: 2,
                background: theme.palette.neutralLight,
            },
            ':last-child::after': { display: 'none' },
        },
    },
    head: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 8,
        minHeight: 36,
    },
    label: {
        fontSize: 18,
        fontWeight: 600,
    },
    why: {
        padding: '2px 10px',
        borderRadius: 12,
        fontSize: 12,
        color: theme.palette.themeDarkAlt,
        background: theme.palette.themeLighterAlt,
    },
    file: {
        padding: '2px 8px',
        borderRadius: 6,
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 12,
        background: theme.palette.neutralLighter,
    },
    line: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
        padding: '2px 4px 2px 14px',
        borderRadius: 8,
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 13,
        color: '#f3f2f1',
        background: '#1f1f1f',
        overflowX: 'auto',
        whiteSpace: 'pre',
    },
    lineButton: {
        flex: '0 0 auto',
        color: '#f3f2f1',
        selectors: {
            ':hover': { color: '#ffffff', background: 'rgba(255, 255, 255, 0.1)' },
            '.ms-Button-icon': { color: 'inherit' },
            ':hover .ms-Button-icon': { color: 'inherit' },
        },
    },
    code: {
        margin: 0,
        padding: '12px 16px',
        borderRadius: 8,
        maxHeight: 360,
        overflow: 'auto',
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 12,
        lineHeight: 18,
        color: theme.semanticColors.bodyText,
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
    const [openFile, setOpenFile] = React.useState<string>()
    const [copied, setCopied] = React.useState<string>()

    const copy = async (key: string, text: string) => {
        await navigator.clipboard?.writeText(text)
        setCopied(key)
        window.setTimeout(() => setCopied(current => current === key ? undefined : current), 1500)
    }

    const renderFile = (file: IProjectFile) => <div key={file.name}>
        <div className={styles.head}>
            <span className={styles.file}>{file.name}</span>
            <ActionButton iconProps={{ iconName: copied === file.name ? 'CheckMark' : 'Copy' }} text={copied === file.name ? 'Copied' : 'Copy'} onClick={() => copy(file.name, file.code)} />
        </div>
        <pre className={styles.code}>{file.code}</pre>
    </div>

    return <ol className={styles.root}>
        {STEPS.map((step, index) => {
            const stepFiles = files.filter(file => step.files.includes(file.name))
            const isOpen = openFile === step.label
            const lineKey = `line-${index}`
            return <li key={step.label} className={styles.step}>
                <div className={styles.head}>
                    <Text className={styles.label}>{step.label}</Text>
                    <span className={styles.why}>{step.why}</span>
                    {step.files.map(name => <span key={name} className={styles.file}>{name}</span>)}
                </div>
                <div className={styles.line}>
                    <span>{step.line}</span>
                    <ActionButton className={styles.lineButton} iconProps={{ iconName: copied === lineKey ? 'CheckMark' : 'Copy' }} ariaLabel='Copy the line' onClick={() => copy(lineKey, step.line)} />
                </div>
                {stepFiles.length > 0 && step.files[0] !== 'src/GridExample.tsx' && <div>
                    <ActionButton iconProps={{ iconName: isOpen ? 'ChevronUp' : 'ChevronDown' }} text={isOpen ? 'Hide the file' : stepFiles.length > 1 ? 'Show the files' : 'Show the file'} onClick={() => setOpenFile(isOpen ? undefined : step.label)} />
                    {isOpen && stepFiles.map(renderFile)}
                </div>}
                {step.files[0] === 'src/GridExample.tsx' && props.renderFirstList()}
            </li>
        })}
    </ol>
}
