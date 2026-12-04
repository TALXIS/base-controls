import React from 'react'
import { Icon, IconButton, ITheme, Link, mergeStyleSets, MessageBar, MessageBarType, Text, useTheme } from '@fluentui/react'
import { GridExampleRunner } from '../grid/GridExampleRunner'
import { storyHref, toStoryId } from '../demos/demo'
import { getParent, getSubpages, GUIDES, IGuide, IGuideSection } from './guide'
import { PageHeader } from './page-header'

const getStyles = (theme: ITheme) => mergeStyleSets({
    root: {
        maxWidth: 1600,
        margin: '0 auto',
        padding: '24px 24px 48px',
        display: 'flex',
        flexDirection: 'column',
        gap: 56,
        color: theme.semanticColors.bodyText,
        '@media (max-width: 640px)': {
            padding: '16px 12px 32px',
        },
    },
    imports: {
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        maxWidth: '100%',
        boxSizing: 'border-box',
        padding: '4px 4px 4px 14px',
        borderRadius: theme.effects.roundedCorner4,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        background: theme.semanticColors.bodyBackground,
    },
    importsCode: {
        overflowX: 'auto',
        whiteSpace: 'nowrap',
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 13,
        lineHeight: 22,
        scrollbarWidth: 'none',
    },
    codeKeyword: {
        color: theme.palette.themePrimary,
    },
    codeString: {
        color: theme.semanticColors.bodySubtext,
    },
    section: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        scrollMarginTop: 16,
    },
    sectionTitle: {
        margin: 0,
        fontSize: 24,
        lineHeight: '1.25',
        fontWeight: 700,
        letterSpacing: '-0.01em',
    },
    license: {
        maxWidth: 900,
    },
    text: {
        ...theme.fonts.mediumPlus,
        lineHeight: 24,
        maxWidth: 900,
        color: theme.semanticColors.bodySubtext,
        'code': {
            fontFamily: 'Consolas, Menlo, monospace',
            fontSize: 13,
            padding: '0 4px',
            borderRadius: 3,
            background: theme.palette.neutralLighter,
        },
    },
    subpageLink: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        fontWeight: 600,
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

//what pulls in ag-grid-enterprise modules
const AG_GRID_ENTERPRISE_PATTERN = /\b(ServerSideGrid|createServerSideRowModelModule|createCellSelectionModule|createClipboardModule|createGroupingModule|TaskGrid|TaskGantt)\b/

const usesAgGridEnterprise = (section: IGuideSection) => section.files.some(file => AG_GRID_ENTERPRISE_PATTERN.test(file.code))

const renderImports = (imports: string, styles: ReturnType<typeof getStyles>) => imports.split(/(\bimport\b|\bfrom\b|'[^']*')/).map((part, index) => {
    const className = part === 'import' || part === 'from' ? styles.codeKeyword : part.startsWith("'") ? styles.codeString : undefined
    return <span key={index} className={className}>{part}</span>
})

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

    return <div className={styles.root}>
        <PageHeader
            title={guide.title}
            iconName={guide.iconName}
            lead={renderInline(guide.lead)}
            trail={<>
                <span>{guide.group}</span>
                {parent && <>
                    <Icon iconName='ChevronRightSmall' />
                    <Link href={storyHref(parent.id)} target='_top'>{parent.title}</Link>
                </>}
            </>}>
            <div className={styles.imports}>
                <code className={styles.importsCode}>{renderImports(guide.imports, styles)}</code>
                <IconButton iconProps={{ iconName: isImportCopied ? 'CheckMark' : 'Copy' }} title='Copy the import' ariaLabel='Copy the import' onClick={copyImports} />
            </div>
        </PageHeader>
        {guide.sections.map(section => <section key={section.title} id={anchorOf(section.title)} className={styles.section}>
            <h2 className={styles.sectionTitle}>{section.title}</h2>
            <Text className={styles.text}>{renderInline(section.text)}</Text>
            {usesAgGridEnterprise(section) && <MessageBar className={styles.license} isMultiline={false} messageBarType={MessageBarType.info}>
                Uses AG Grid Enterprise, which needs an <Link href='https://www.ag-grid.com/license-pricing/' target='_blank'>AG Grid licence</Link>.
            </MessageBar>}
            <GridExampleRunner
                seedCode={section.files}
                tabs={['preview', 'code']}
                editorHeight='480px'
                assistant={{ suggestions: section.suggestions, knowledge: guide.knowledge }}
                demo={section.demo} />
        </section>)}
        {subpages.length > 0 && <div className={styles.usedIn}>
            <Text>More on {guide.title}:</Text>
            {subpages.map(subpage => <Link key={subpage.id} className={styles.subpageLink} href={storyHref(subpage.id)} target='_top'><Icon iconName={subpage.iconName} />{subpage.title}</Link>)}
        </div>}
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
