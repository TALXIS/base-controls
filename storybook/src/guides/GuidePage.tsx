import React from 'react'
import { Icon, IconButton, ITheme, Link, mergeStyleSets, Text, useTheme } from '@fluentui/react'
import { GridExampleRunner } from '../grid/GridExampleRunner'
import { storyHref, toStoryId } from '../demos/demo'
import { getParent, getSubpages, GUIDES, IGuide } from './guide'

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
        borderRadius: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 24,
        color: theme.palette.themePrimary,
        background: theme.palette.themeLighterAlt,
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
        display: 'flex',
        alignItems: 'center',
        maxWidth: '100%',
        borderRadius: 16,
        paddingLeft: 12,
        background: theme.palette.neutralLighter,
    },
    importsCode: {
        overflowX: 'auto',
        whiteSpace: 'nowrap',
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 12,
        color: theme.semanticColors.bodySubtext,
        scrollbarWidth: 'none',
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
    parentLink: {
        fontSize: 14,
        fontWeight: 600,
    },
    subpages: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: 12,
    },
    subpage: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        padding: 16,
        borderRadius: 8,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        color: 'inherit',
        textDecoration: 'none',
        selectors: {
            ':hover': { background: theme.palette.neutralLighterAlt, borderColor: theme.palette.neutralTertiaryAlt },
        },
    },
    subpageTitle: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 16,
        fontWeight: 600,
        color: theme.palette.themePrimary,
    },
    chips: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 6,
    },
    chip: {
        padding: '2px 10px',
        borderRadius: 12,
        fontSize: 12,
        color: theme.palette.themeDarkAlt,
        background: theme.palette.themeLighterAlt,
        border: `1px solid ${theme.palette.themeLighter}`,
        textDecoration: 'none',
        selectors: {
            ':hover': { background: theme.palette.themeLighter },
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
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const index = GUIDES.indexOf(guide)
    const previous = GUIDES[index - 1]
    const next = GUIDES[index + 1]
    const parent = getParent(guide)
    const subpages = getSubpages(guide)
    const labelOf = (other: IGuide) => other.parent ? `${other.parent}: ${other.title}` : other.title

    React.useEffect(() => {
        const hash = (() => {
            try {
                return window.parent.location.hash
            } catch {
                return window.location.hash
            }
        })()
        const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
        if (target) {
            window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 600)
        }
    }, [guide.id])

    const [isImportCopied, setIsImportCopied] = React.useState(false)
    const copyImports = async () => {
        await navigator.clipboard?.writeText(guide.imports)
        setIsImportCopied(true)
        window.setTimeout(() => setIsImportCopied(false), 1500)
    }

    const scrollTo = (title: string) => (event: React.MouseEvent) => {
        event.preventDefault()
        document.getElementById(anchorOf(title))?.scrollIntoView({ behavior: 'smooth' })
    }

    return <div className={styles.root}>
        <div className={styles.header}>
            <div className={styles.badge}><Icon iconName={guide.iconName} /></div>
            <div className={styles.heading}>
                {parent && <Link className={styles.parentLink} href={storyHref(parent.id)} target='_top'>{parent.title}</Link>}
                <h1 className={styles.title}>{guide.title}</h1>
                <Text className={styles.lead}>{renderInline(guide.lead)}</Text>
                <div className={styles.imports}>
                    <code className={styles.importsCode}>{guide.imports}</code>
                    <IconButton iconProps={{ iconName: isImportCopied ? 'CheckMark' : 'Copy' }} title='Copy the import' ariaLabel='Copy the import' onClick={copyImports} />
                </div>
                {guide.sections.length > 1 && <div className={styles.chips}>
                    {guide.sections.map(section => <a key={section.title} className={styles.chip} href={`#${anchorOf(section.title)}`} onClick={scrollTo(section.title)}>{section.title}</a>)}
                </div>}
            </div>
        </div>
        {subpages.length > 0 && <div className={styles.subpages}>
            {subpages.map(subpage => <div key={subpage.id} className={styles.subpage}>
                <Link className={styles.subpageTitle} href={storyHref(subpage.id)} target='_top'><Icon iconName={subpage.iconName} />{subpage.title}</Link>
                <div className={styles.chips}>
                    {subpage.sections.map(section => <a key={section.title} className={styles.chip} href={`${storyHref(subpage.id)}#${anchorOf(section.title)}`} target='_top'>{section.title}</a>)}
                </div>
            </div>)}
        </div>}
        {guide.sections.map(section => <section key={section.title} id={anchorOf(section.title)} className={styles.section}>
            <h2 className={styles.sectionTitle}>{section.title}</h2>
            <Text className={styles.text}>{renderInline(section.text)}</Text>
            <GridExampleRunner
                seedCode={section.files}
                tabs={['preview', 'code']}
                editorHeight='480px'
                assistant={{ suggestions: section.suggestions, knowledge: guide.knowledge }}
                demo={section.demo} />
        </section>)}
        {(guide.usedIn?.length ?? 0) > 0 && <div className={styles.usedIn}>
            <Text>See it in an app:</Text>
            {guide.usedIn!.map(title => <Link key={title} href={storyHref(toStoryId(`Example apps/${title}`, title))} target='_top'>{title}</Link>)}
        </div>}
        <div className={styles.nav}>
            {previous ? <Link href={storyHref(previous.id)} target='_top'>← {labelOf(previous)}</Link> : <span />}
            {next ? <Link href={storyHref(next.id)} target='_top'>{labelOf(next)} →</Link> : <span />}
        </div>
    </div>
}
