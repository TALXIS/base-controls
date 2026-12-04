import React from 'react'
import { Icon, ITheme, Link, mergeStyleSets, MessageBar, MessageBarType, Stack, Text, useTheme } from '@fluentui/react'
import { GridExampleRunner } from '../grid/GridExampleRunner'
import { IDemo, storyHref } from './demo'
import { createProjectFiles } from './project'
import { ProjectFiles } from './ProjectFiles'

const NO_EXTRAS = () => ({})

const AG_GRID_ENTERPRISE_PATTERN = /\b(ServerSideGrid|createServerSideRowModelModule|createCellSelectionModule|createClipboardModule|createGroupingModule|TaskGrid|TaskGantt)\b/

const getStyles = (theme: ITheme) => mergeStyleSets({
    root: {
        maxWidth: 1600,
        margin: '0 auto',
        padding: '24px 24px 48px',
        color: theme.semanticColors.bodyText,
        '@media (max-width: 640px)': {
            padding: '16px 12px 32px',
        },
    },
    icon: {
        fontSize: 32,
        color: theme.palette.themePrimary,
    },
    title: {
        ...theme.fonts.xxLarge,
        margin: 0,
        fontWeight: 600,
    },
    subtext: {
        color: theme.semanticColors.bodySubtext,
    },
    runner: {
        minHeight: 600,
    },
    sectionTitle: {
        ...theme.fonts.xLarge,
        margin: 0,
        fontWeight: 600,
    },
    code: {
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 12,
    },
    nav: {
        borderTop: `1px solid ${theme.semanticColors.bodyDivider}`,
        paddingTop: 16,
    },
})

const toPackageName = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export interface IDemoPageProps {
    demo: IDemo
    previous?: IDemo
    next?: IDemo
}

/** A demo app with its tour, its code, the AI assistant beside it, and the project that runs it. */
export const DemoPage = (props: IDemoPageProps) => {
    const theme = useTheme()
    const { demo } = props
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const extras = (demo.useRunnerExtras ?? NO_EXTRAS)()
    const projectFiles = React.useMemo(() => createProjectFiles({ name: toPackageName(demo.title), files: demo.files, appProps: demo.appProps }), [demo])

    return <Stack className={styles.root} tokens={{ childrenGap: 24 }}>
        <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 16 }}>
            <Icon iconName={demo.iconName} className={styles.icon} />
            <Stack tokens={{ childrenGap: 4 }}>
                <h1 className={styles.title}>{demo.title}</h1>
                <Text variant='mediumPlus' className={styles.subtext}>{demo.pitch}</Text>
                <Text className={styles.subtext}>{demo.features.join(' · ')}</Text>
            </Stack>
        </Stack>
        {demo.files.some(file => AG_GRID_ENTERPRISE_PATTERN.test(file.code)) && <MessageBar isMultiline={false} messageBarType={MessageBarType.info}>
            Uses AG Grid Enterprise, which needs an <Link href='https://www.ag-grid.com/license-pricing/' target='_blank'>AG Grid licence</Link>.
        </MessageBar>}
        <section className={styles.runner} aria-label={demo.title}>
            <GridExampleRunner
                {...extras}
                seedCode={demo.files}
                dataset={demo.dataset}
                tabs={demo.dataset ? ['preview', 'code', 'data'] : ['preview', 'code']}
                demo={demo.demo}
                assistant={{ suggestions: demo.suggestions, knowledge: demo.knowledge }} />
        </section>
        <Stack as='section' aria-label='Your app' tokens={{ childrenGap: 8 }}>
            <Stack horizontal wrap verticalAlign='baseline' horizontalAlign='space-between' tokens={{ childrenGap: 8 }}>
                <h2 className={styles.sectionTitle}>Your app</h2>
                <Text className={`${styles.code} ${styles.subtext}`}>npm install &amp;&amp; npm run dev</Text>
            </Stack>
            <Text className={styles.subtext}>Built with <span className={styles.code}>{demo.builtWith.join(', ')}</span></Text>
            <ProjectFiles files={projectFiles} />
        </Stack>
        <Stack horizontal horizontalAlign='space-between' className={styles.nav}>
            {props.previous ? <Link href={storyHref(props.previous.id)} target='_top'>← {props.previous.title}</Link> : <span />}
            {props.next ? <Link href={storyHref(props.next.id)} target='_top'>{props.next.title} →</Link> : <span />}
        </Stack>
    </Stack>
}
