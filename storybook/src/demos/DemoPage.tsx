import React from 'react'
import { DefaultButton, Icon, ITheme, Link, mergeStyleSets, PrimaryButton, Text, useTheme } from '@fluentui/react'
import { GridExampleRunner } from '../grid/GridExampleRunner'
import { IDemo, storyHref } from './demo'
import { createProjectFiles } from './project'
import { ProjectFiles } from './ProjectFiles'

const NO_EXTRAS = () => ({})

const getStyles = (theme: ITheme) => mergeStyleSets({
    root: {
        maxWidth: 1600,
        margin: '0 auto',
        padding: '24px 24px 48px',
        display: 'flex',
        flexDirection: 'column',
        gap: 28,
        color: theme.semanticColors.bodyText,
        '@media (max-width: 640px)': {
            padding: '16px 12px 32px',
            gap: 20,
        },
    },
    header: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 16,
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    identity: {
        display: 'flex',
        gap: 16,
        alignItems: 'center',
        minWidth: 0,
    },
    badge: {
        flex: '0 0 auto',
        width: 56,
        height: 56,
        borderRadius: 14,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 28,
        color: theme.palette.white,
        background: `linear-gradient(135deg, ${theme.palette.themeDark}, ${theme.palette.themePrimary} 60%, ${theme.palette.themeTertiary})`,
        boxShadow: theme.effects.elevation8,
    },
    heading: {
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        minWidth: 0,
    },
    title: {
        margin: 0,
        fontSize: 28,
        fontWeight: 700,
        lineHeight: 34,
    },
    pitch: {
        fontSize: 15,
        color: theme.semanticColors.bodySubtext,
    },
    actions: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8,
    },
    chips: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 6,
        marginTop: -12,
    },
    chip: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '3px 10px',
        borderRadius: 14,
        fontSize: 12,
        fontWeight: 600,
        color: theme.palette.themeDarkAlt,
        background: theme.palette.themeLighterAlt,
        border: `1px solid ${theme.palette.themeLighter}`,
    },
    runner: {
        minHeight: 600,
    },
    sectionTitle: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        margin: '0 0 12px',
        fontSize: 20,
        fontWeight: 600,
    },
    sectionIcon: {
        color: theme.palette.themePrimary,
    },
    cards: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 3fr) minmax(0, 2fr)',
        gap: 16,
        '@media (max-width: 900px)': {
            gridTemplateColumns: 'minmax(0, 1fr)',
        },
    },
    card: {
        padding: 20,
        borderRadius: 10,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        background: theme.semanticColors.bodyBackground,
        boxShadow: theme.effects.elevation4,
    },
    steps: {
        margin: 0,
        padding: 0,
        listStyle: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        counterReset: 'step',
    },
    step: {
        display: 'flex',
        gap: 10,
        alignItems: 'baseline',
        counterIncrement: 'step',
        selectors: {
            '::before': {
                content: 'counter(step)',
                flex: '0 0 auto',
                width: 22,
                height: 22,
                lineHeight: '22px',
                borderRadius: '50%',
                textAlign: 'center',
                fontSize: 12,
                fontWeight: 700,
                color: theme.palette.white,
                background: theme.palette.themePrimary,
            },
        },
    },
    parts: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 6,
    },
    part: {
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 12,
        padding: '3px 8px',
        borderRadius: 6,
        color: theme.semanticColors.bodyText,
        background: theme.palette.neutralLighter,
    },
    projectHeader: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        gap: 8,
    },
    command: {
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 13,
        padding: '4px 10px',
        borderRadius: 6,
        color: theme.palette.white,
        background: theme.palette.neutralPrimary,
    },
    nav: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: 12,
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
    const runnerRef = React.useRef<HTMLElement>(null)
    const projectRef = React.useRef<HTMLElement>(null)
    const projectFiles = React.useMemo(() => createProjectFiles({ name: toPackageName(demo.title), files: demo.files, appProps: demo.appProps }), [demo])

    //the runner owns its Play demo button
    const playTour = () => {
        runnerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        const play = [...runnerRef.current?.querySelectorAll('button') ?? []].find(button => /^Play/.test(button.textContent?.trim() ?? ''))
        play?.click()
    }

    return <div className={styles.root}>
        <header className={styles.header}>
            <div className={styles.identity}>
                <div className={styles.badge}><Icon iconName={demo.iconName} /></div>
                <div className={styles.heading}>
                    <h1 className={styles.title}>{demo.title}</h1>
                    <Text className={styles.pitch}>{demo.pitch}</Text>
                </div>
            </div>
            <div className={styles.actions}>
                {demo.demo?.steps && <PrimaryButton iconProps={{ iconName: 'Play' }} text='Play the tour' onClick={playTour} />}
                <DefaultButton iconProps={{ iconName: 'Download' }} text='Run it in your app' onClick={() => projectRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })} />
            </div>
        </header>
        <div className={styles.chips}>
            {demo.features.map(feature => <span key={feature} className={styles.chip}><Icon iconName='CheckMark' />{feature}</span>)}
        </div>
        <section ref={runnerRef} className={styles.runner} aria-label={demo.title}>
            <GridExampleRunner
                {...extras}
                seedCode={demo.files}
                dataset={demo.dataset}
                tabs={demo.dataset ? ['preview', 'code', 'data'] : ['preview', 'code']}
                demo={demo.demo}
                assistant={{ suggestions: demo.suggestions, knowledge: demo.knowledge }} />
        </section>
        <div className={styles.cards}>
            <div className={styles.card}>
                <h2 className={styles.sectionTitle}><Icon iconName='TouchPointer' className={styles.sectionIcon} />Try it</h2>
                <ol className={styles.steps}>
                    {demo.tryIt.map(item => <li key={item} className={styles.step}><Text>{item}</Text></li>)}
                </ol>
            </div>
            <div className={styles.card}>
                <h2 className={styles.sectionTitle}><Icon iconName='Puzzle' className={styles.sectionIcon} />Built with</h2>
                <div className={styles.parts}>
                    {demo.builtWith.map(part => <span key={part} className={styles.part}>{part}</span>)}
                </div>
            </div>
        </div>
        <section ref={projectRef} aria-label='Your app'>
            <div className={styles.projectHeader}>
                <h2 className={styles.sectionTitle}><Icon iconName='OpenFolderHorizontal' className={styles.sectionIcon} />Your app</h2>
                <span className={styles.command}>npm install &amp;&amp; npm run dev</span>
            </div>
            <ProjectFiles files={projectFiles} />
        </section>
        <nav className={styles.nav}>
            {props.previous ? <Link href={storyHref(props.previous.id)} target='_top'>← {props.previous.title}</Link> : <span />}
            {props.next ? <Link href={storyHref(props.next.id)} target='_top'>{props.next.title} →</Link> : <span />}
        </nav>
    </div>
}
