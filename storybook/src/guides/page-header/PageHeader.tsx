import React from 'react'
import { Icon, Text, useTheme } from '@fluentui/react'
import { getPageHeaderStyles } from './styles'

export interface IPageHeaderProps {
    title: string
    lead: React.ReactNode
    iconName?: string
    /** Where the page sits, drawn above the title. */
    trail?: React.ReactNode
    /** Drawn under the lead, such as the import or a picker. */
    children?: React.ReactNode
}

/** The panel every Storybook page opens with. */
export const PageHeader = (props: IPageHeaderProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getPageHeaderStyles(theme), [theme])
    return <header className={styles.root}>
        {props.trail && <div className={styles.trail}>{props.trail}</div>}
        <div className={styles.heading}>
            {props.iconName && <div className={styles.badge}><Icon iconName={props.iconName} /></div>}
            <h1 className={styles.title}>{props.title}</h1>
        </div>
        <Text className={styles.lead}>{props.lead}</Text>
        {props.children && <div className={styles.extra}>{props.children}</div>}
    </header>
}
