import React from 'react'
import { ActionButton, ITheme, mergeStyleSets, Text, useTheme } from '@fluentui/react'
import { GridCodeEditor } from '../grid/GridCodeEditor'
import type { IProjectFile } from './project'

const getStyles = (theme: ITheme) => mergeStyleSets({
    bar: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
        marginBottom: 4,
    },
    purpose: {
        minWidth: 0,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        color: theme.semanticColors.bodySubtext,
    },
})

const NO_CHANGE = () => undefined

export interface IProjectFilesProps {
    files: IProjectFile[]
}

/** A project's files in the Code tab's file browser, read only, with a copy button. */
export const ProjectFiles = (props: IProjectFilesProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const [activeName, setActiveName] = React.useState(props.files[0].name)
    const [copiedName, setCopiedName] = React.useState<string>()
    const active = props.files.find(file => file.name === activeName) ?? props.files[0]

    const copy = async () => {
        await navigator.clipboard?.writeText(active.code)
        setCopiedName(active.name)
        window.setTimeout(() => setCopiedName(current => current === active.name ? undefined : current), 1500)
    }

    return <div>
        <div className={styles.bar}>
            <Text className={styles.purpose}>{active.purpose}</Text>
            <ActionButton iconProps={{ iconName: copiedName === active.name ? 'CheckMark' : 'Copy' }} text={copiedName === active.name ? 'Copied' : 'Copy file'} onClick={copy} />
        </div>
        <GridCodeEditor files={props.files} activeFile={active.name} onActiveFileChange={setActiveName} onChange={NO_CHANGE} height='440px' readOnly />
    </div>
}
