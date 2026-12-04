import React from 'react'
import Editor from '@monaco-editor/react'
import { ActionButton, Icon, ITheme, mergeStyleSets, Text, useTheme } from '@fluentui/react'
import { baseEditorOptions, useMonacoTheme } from '../form/shared/monacoEditor'
import type { IProjectFile } from './project'

const FILE_ICONS: Record<IProjectFile['language'], string> = { json: 'Settings', typescript: 'Code', html: 'FileHTML' }

const getStyles = (theme: ITheme) => mergeStyleSets({
    root: {
        display: 'grid',
        gridTemplateColumns: 'minmax(220px, 300px) 1fr',
        borderRadius: 10,
        overflow: 'hidden',
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        boxShadow: theme.effects.elevation4,
        background: theme.semanticColors.bodyBackground,
        '@media (max-width: 760px)': {
            gridTemplateColumns: '1fr',
        },
    },
    list: {
        display: 'flex',
        flexDirection: 'column',
        padding: 8,
        gap: 2,
        background: theme.palette.neutralLighterAlt,
        borderRight: `1px solid ${theme.semanticColors.bodyDivider}`,
        '@media (max-width: 760px)': {
            borderRight: 'none',
            borderBottom: `1px solid ${theme.semanticColors.bodyDivider}`,
            maxHeight: 220,
            overflowY: 'auto',
        },
    },
    file: {
        width: '100%',
        boxSizing: 'border-box',
        display: 'grid',
        gridTemplateColumns: '20px 1fr',
        columnGap: 8,
        alignItems: 'center',
        padding: '6px 10px',
        border: 'none',
        borderRadius: 6,
        textAlign: 'left',
        cursor: 'pointer',
        color: theme.semanticColors.bodyText,
        background: 'transparent',
        selectors: {
            ':hover': { background: theme.palette.neutralLight },
            ':focus-visible': { outline: `2px solid ${theme.palette.themePrimary}` },
        },
    },
    fileSelected: {
        background: theme.palette.themeLighter,
        selectors: { ':hover': { background: theme.palette.themeLighter } },
    },
    fileIcon: {
        color: theme.palette.themePrimary,
    },
    fileName: {
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 13,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
    },
    filePurpose: {
        gridColumn: 2,
        fontSize: 12,
        color: theme.semanticColors.bodySubtext,
    },
    viewer: {
        display: 'flex',
        flexDirection: 'column',
        minWidth: 0,
    },
    viewerBar: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
        padding: '4px 8px 4px 16px',
        borderBottom: `1px solid ${theme.semanticColors.bodyDivider}`,
    },
    viewerName: {
        fontFamily: 'Consolas, Menlo, monospace',
        fontWeight: 600,
    },
})

export interface IProjectFilesProps {
    files: IProjectFile[]
}

/** A project's files, one shown at a time, each with a copy button. */
export const ProjectFiles = (props: IProjectFilesProps) => {
    const theme = useTheme()
    const monacoTheme = useMonacoTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const [selectedName, setSelectedName] = React.useState(props.files[0].name)
    const [copiedName, setCopiedName] = React.useState<string>()
    const selected = props.files.find(file => file.name === selectedName) ?? props.files[0]

    const copy = async (file: IProjectFile) => {
        await navigator.clipboard?.writeText(file.code)
        setCopiedName(file.name)
        window.setTimeout(() => setCopiedName(current => current === file.name ? undefined : current), 1500)
    }

    return <div className={styles.root}>
        <div className={styles.list} role='tablist' aria-label='Project files'>
            {props.files.map(file => <button
                key={file.name}
                role='tab'
                aria-selected={file === selected}
                className={file === selected ? `${styles.file} ${styles.fileSelected}` : styles.file}
                onClick={() => setSelectedName(file.name)}>
                <Icon iconName={FILE_ICONS[file.language]} className={styles.fileIcon} />
                <span className={styles.fileName}>{file.name}</span>
                <span className={styles.filePurpose}>{file.purpose}</span>
            </button>)}
        </div>
        <div className={styles.viewer}>
            <div className={styles.viewerBar}>
                <Text className={styles.viewerName}>{selected.name}</Text>
                <ActionButton iconProps={{ iconName: copiedName === selected.name ? 'CheckMark' : 'Copy' }} text={copiedName === selected.name ? 'Copied' : 'Copy file'} onClick={() => copy(selected)} />
            </div>
            <Editor
                height='440px'
                path={`project/${selected.name}`}
                language={selected.language}
                value={selected.code}
                theme={monacoTheme}
                options={{ ...baseEditorOptions, readOnly: true, domReadOnly: true, padding: { top: 12, bottom: 12 } }} />
        </div>
    </div>
}
