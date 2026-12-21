import React from 'react'
import { Text, useTheme } from '@fluentui/react'
import { getPageHeaderStyles } from './styles'

export interface IPageHeaderProps {
    title: string
    lead: React.ReactNode
    /** Drawn under the lead, such as the import or a picker. */
    children?: React.ReactNode
}

/** The heading every Storybook page opens with. */
export const PageHeader = (props: IPageHeaderProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getPageHeaderStyles(theme), [theme])
    return <header className={styles.root}>
        <h1 className={styles.title}>{props.title}</h1>
        <Text className={styles.lead}>{props.lead}</Text>
        {props.children && <div className={styles.extra}>{props.children}</div>}
    </header>
}
