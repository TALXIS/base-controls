import React from 'react'
import { Icon, ITheme, Link, mergeStyleSets, Text, useTheme } from '@fluentui/react'
import { GridExampleRunner } from '../grid/GridExampleRunner'
import { IDemo, storyHref } from './demo'

const NO_EXTRAS = () => ({})

const getStyles = (theme: ITheme, color: string) => mergeStyleSets({
    root: {
        maxWidth: 1600,
        margin: '0 auto',
        padding: '24px 24px 48px',
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        color: theme.semanticColors.bodyText,
        '@media (max-width: 640px)': {
            padding: '16px 12px 32px',
        },
    },
    header: {
        display: 'flex',
        gap: 16,
        alignItems: 'flex-start',
    },
    badge: {
        flex: '0 0 auto',
        width: 48,
        height: 48,
        borderRadius: 12,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 24,
        color: '#fff',
        background: color,
    },
    heading: {
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
    },
    title: {
        margin: 0,
        fontSize: 28,
        fontWeight: 600,
        lineHeight: 34,
    },
    pitch: {
        fontSize: 16,
        color: theme.semanticColors.bodySubtext,
    },
    pills: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 6,
        marginTop: 4,
    },
    pill: {
        padding: '2px 10px',
        borderRadius: 12,
        fontSize: 12,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        color: theme.semanticColors.bodySubtext,
    },
    runner: {
        minHeight: 600,
    },
    details: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 24,
    },
    sectionTitle: {
        display: 'block',
        fontWeight: 600,
        marginBottom: 8,
    },
    list: {
        margin: 0,
        paddingLeft: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
    },
    code: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 6,
    },
    codePill: {
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 12,
        padding: '2px 8px',
        borderRadius: 4,
        background: theme.palette.neutralLighter,
    },
    nav: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: 12,
        borderTop: `1px solid ${theme.semanticColors.bodyDivider}`,
        paddingTop: 16,
    },
})

export interface IDemoPageProps {
    demo: IDemo
    previous?: IDemo
    next?: IDemo
}

/** A demo app with its code, the AI assistant beside it, and what to try. */
export const DemoPage = (props: IDemoPageProps) => {
    const theme = useTheme()
    const { demo } = props
    const styles = React.useMemo(() => getStyles(theme, demo.color), [theme, demo.color])
    const extras = (demo.useRunnerExtras ?? NO_EXTRAS)()

    return <div className={styles.root}>
        <div className={styles.header}>
            <div className={styles.badge}><Icon iconName={demo.iconName} /></div>
            <div className={styles.heading}>
                <h1 className={styles.title}>{demo.title}</h1>
                <Text className={styles.pitch}>{demo.pitch}</Text>
                <div className={styles.pills}>
                    {demo.features.map(feature => <span key={feature} className={styles.pill}>{feature}</span>)}
                </div>
            </div>
        </div>
        <div className={styles.runner}>
            <GridExampleRunner
                {...extras}
                seedCode={demo.files}
                dataset={demo.dataset}
                tabs={demo.dataset ? ['preview', 'code', 'split', 'data'] : ['preview', 'code', 'split']}
                assistant={{ suggestions: demo.suggestions, knowledge: demo.knowledge, isOpen: true }} />
        </div>
        <div className={styles.details}>
            <div>
                <Text className={styles.sectionTitle}>Try it</Text>
                <ul className={styles.list}>
                    {demo.tryIt.map(item => <li key={item}><Text>{item}</Text></li>)}
                </ul>
            </div>
            <div>
                <Text className={styles.sectionTitle}>Built with</Text>
                <div className={styles.code}>
                    {demo.builtWith.map(part => <span key={part} className={styles.codePill}>{part}</span>)}
                </div>
            </div>
        </div>
        <div className={styles.nav}>
            {props.previous ? <Link href={storyHref(props.previous.id)} target='_top'>← {props.previous.title}</Link> : <span />}
            {props.next ? <Link href={storyHref(props.next.id)} target='_top'>{props.next.title} →</Link> : <span />}
        </div>
    </div>
}
