import React from 'react'
import { Icon, ITheme, Link, mergeStyleSets, Text, useTheme } from '@fluentui/react'
import { GridExampleRunner } from '../grid/GridExampleRunner'
import { storyHref, toStoryId } from '../demos/demo'
import { GUIDES, IGuide, IGuideGroup } from './guide'

const GROUP_COLORS: Record<IGuideGroup, string> = {
    Fields: '#0f6cbd',
    Controls: '#8764b8',
    Customise: '#c239b3',
}

const getStyles = (theme: ITheme, color: string) => mergeStyleSets({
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
        gap: 8,
        minWidth: 0,
    },
    title: {
        margin: 0,
        fontSize: 28,
        fontWeight: 600,
        lineHeight: 34,
    },
    lead: {
        fontSize: 16,
        color: theme.semanticColors.bodySubtext,
        maxWidth: 900,
    },
    imports: {
        alignSelf: 'flex-start',
        maxWidth: '100%',
        boxSizing: 'border-box',
        overflowX: 'auto',
        margin: 0,
        padding: '6px 10px',
        borderRadius: 4,
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 13,
        background: theme.palette.neutralLighter,
    },
    contents: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '4px 16px',
    },
    section: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        scrollMarginTop: 16,
    },
    sectionTitle: {
        margin: 0,
        fontSize: 20,
        fontWeight: 600,
    },
    text: {
        maxWidth: 900,
        marginBottom: 4,
        'code': {
            fontFamily: 'Consolas, Menlo, monospace',
            fontSize: 13,
            padding: '0 4px',
            borderRadius: 3,
            background: theme.palette.neutralLighter,
        },
    },
    usedIn: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'baseline',
        gap: 12,
    },
    nav: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: 12,
        borderTop: `1px solid ${theme.semanticColors.bodyDivider}`,
        paddingTop: 16,
    },
})

const renderInline = (text: string) => text.split(/(`[^`]+`)/).map((part, index) => part.startsWith('`') && part.endsWith('`')
    ? <code key={index}>{part.slice(1, -1)}</code>
    : <React.Fragment key={index}>{part}</React.Fragment>)

const anchorOf = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export interface IGuidePageProps {
    guide: IGuide
}

/** A field, control or customisation: what it is, then one live, editable example per thing it does. */
export const GuidePage = (props: IGuidePageProps) => {
    const theme = useTheme()
    const { guide } = props
    const styles = React.useMemo(() => getStyles(theme, GROUP_COLORS[guide.group]), [theme, guide.group])
    const index = GUIDES.indexOf(guide)
    const previous = GUIDES[index - 1]
    const next = GUIDES[index + 1]

    const scrollTo = (title: string) => (event: React.MouseEvent) => {
        event.preventDefault()
        document.getElementById(anchorOf(title))?.scrollIntoView({ behavior: 'smooth' })
    }

    return <div className={styles.root}>
        <div className={styles.header}>
            <div className={styles.badge}><Icon iconName={guide.iconName} /></div>
            <div className={styles.heading}>
                <h1 className={styles.title}>{guide.title}</h1>
                <Text className={styles.lead}>{renderInline(guide.lead)}</Text>
                <pre className={styles.imports}>{guide.imports}</pre>
                {guide.sections.length > 1 && <div className={styles.contents}>
                    {guide.sections.map(section => <Link key={section.title} href={`#${anchorOf(section.title)}`} onClick={scrollTo(section.title)}>{section.title}</Link>)}
                </div>}
            </div>
        </div>
        {guide.sections.map(section => <section key={section.title} id={anchorOf(section.title)} className={styles.section}>
            <h2 className={styles.sectionTitle}>{section.title}</h2>
            <Text className={styles.text}>{renderInline(section.text)}</Text>
            <GridExampleRunner
                seedCode={section.files}
                tabs={['preview', 'code']}
                editorHeight='480px'
                assistant={{ suggestions: section.suggestions, knowledge: guide.knowledge }} />
        </section>)}
        {(guide.usedIn?.length ?? 0) > 0 && <div className={styles.usedIn}>
            <Text>See it in an app:</Text>
            {guide.usedIn!.map(title => <Link key={title} href={storyHref(toStoryId(`Example apps/${title}`, title))} target='_top'>{title}</Link>)}
        </div>}
        <div className={styles.nav}>
            {previous ? <Link href={storyHref(previous.id)} target='_top'>← {previous.title}</Link> : <span />}
            {next ? <Link href={storyHref(next.id)} target='_top'>{next.title} →</Link> : <span />}
        </div>
    </div>
}
