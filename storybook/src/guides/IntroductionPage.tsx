import React from 'react'
import { DefaultButton, Icon, ITheme, Link, mergeStyleSets, PrimaryButton, Text, useTheme } from '@fluentui/react'
import { GridExampleRunner } from '../grid/GridExampleRunner'
import { IDemo, storyHref } from '../demos/demo'
import { GUIDES, IGuideGroup } from './guide'
import FIRST_LIST from './introduction/GridExample.tsx?raw'

const getStyles = (theme: ITheme) => mergeStyleSets({
    root: {
        maxWidth: 1280,
        margin: '0 auto',
        padding: '48px 24px 64px',
        display: 'flex',
        flexDirection: 'column',
        gap: 48,
        color: theme.semanticColors.bodyText,
        '@media (max-width: 640px)': {
            padding: '24px 16px 48px',
            gap: 36,
        },
    },
    hero: {
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        maxWidth: 860,
    },
    title: {
        margin: 0,
        fontSize: 44,
        lineHeight: 52,
        fontWeight: 700,
        '@media (max-width: 640px)': {
            fontSize: 32,
            lineHeight: 40,
        },
    },
    lead: {
        fontSize: 18,
        lineHeight: 28,
        color: theme.semanticColors.bodySubtext,
    },
    actions: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 8,
    },
    section: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
    },
    sectionTitle: {
        margin: 0,
        fontSize: 24,
        fontWeight: 600,
    },
    sectionLead: {
        maxWidth: 860,
        color: theme.semanticColors.bodySubtext,
    },
    parts: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: 16,
    },
    part: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        padding: 20,
        borderRadius: 8,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
    },
    partHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 18,
        fontWeight: 600,
    },
    partIcon: {
        color: theme.palette.themePrimary,
    },
    partText: {
        color: theme.semanticColors.bodySubtext,
    },
    links: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '2px 12px',
        marginTop: 'auto',
        paddingTop: 4,
    },
    code: {
        margin: 0,
        padding: '10px 14px',
        borderRadius: 6,
        overflowX: 'auto',
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 13,
        background: theme.palette.neutralLighter,
    },
    steps: {
        margin: 0,
        paddingLeft: 22,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        maxWidth: 860,
    },
    apps: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: 12,
    },
    app: {
        display: 'flex',
        gap: 12,
        alignItems: 'flex-start',
        padding: 14,
        borderRadius: 10,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        textDecoration: 'none',
        color: 'inherit',
        selectors: {
            ':hover': { boxShadow: theme.effects.elevation8 },
            ':focus-visible': { outline: `2px solid ${theme.palette.themePrimary}` },
        },
    },
    appIcon: {
        flex: '0 0 auto',
        width: 36,
        height: 36,
        borderRadius: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 18,
        color: theme.palette.themePrimary,
        background: theme.palette.themeLighterAlt,
    },
    appText: {
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
    },
})

const PARTS: { group: IGuideGroup, iconName: string, text: string }[] = [
    {
        group: 'Fields',
        iconName: 'TextField',
        text: 'An input for one value of each Dataverse data type. Each formats and parses in the user\'s own settings, validates, and reports the new value back to you.',
    },
    {
        group: 'Controls',
        iconName: 'Table',
        text: 'Widgets for many records: lists with views, editable grids, task plans with a Gantt chart, checklists, forms, maps and ribbons. They load from a data provider and draw their cells with the fields.',
    },
    {
        group: 'Customise',
        iconName: 'Edit',
        text: 'Every control changes in steps: your theme and language, then props, slots that redraw a piece, hooks that change a decision, modules that add a feature, and controls of your own.',
    },
]

const go = (storyId: string) => {
    window.open(storyHref(storyId), '_top')
}

export interface IIntroductionPageProps {
    apps: IDemo[]
    playgroundId: string
    buildWithAiId: string
}

/** What the library is, what it is made of, how to start, and where to go next. */
export const IntroductionPage = (props: IIntroductionPageProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const guideId = (group: IGuideGroup, title: string) => GUIDES.find(guide => guide.group === group && guide.title === title && !guide.parent)!.id

    return <div className={styles.root}>
        <div className={styles.hero}>
            <h1 className={styles.title}>Base Controls</h1>
            <Text className={styles.lead}>
                A React library of ready-made controls for business apps: an input for every Dataverse data type, and the lists, grids, task plans, forms and maps built from them. They run in your own React app and inside Power Apps as PCF controls, and you can change any piece of them without forking.
            </Text>
            <div className={styles.actions}>
                <PrimaryButton iconProps={{ iconName: 'Table' }} text='Start with the Grid' onClick={() => go(guideId('Controls', 'Grid'))} />
                <DefaultButton iconProps={{ iconName: 'AppIconDefault' }} text='See example apps' onClick={() => go(props.apps[0].id)} />
                <DefaultButton iconProps={{ iconName: 'Robot' }} text='Use it with your AI agent' onClick={() => go(props.buildWithAiId)} />
            </div>
        </div>

        <section className={styles.section}>
            <h2 className={styles.sectionTitle}>What it is made of</h2>
            <Text className={styles.sectionLead}>Three groups of pages, one for each layer. Each page shows one control working, one thing at a time, with code you can edit and copy.</Text>
            <div className={styles.parts}>
                {PARTS.map(part => <div key={part.group} className={styles.part}>
                    <Text className={styles.partHeader}><Icon iconName={part.iconName} className={styles.partIcon} />{part.group}</Text>
                    <Text className={styles.partText}>{part.text}</Text>
                    <div className={styles.links}>
                        {GUIDES.filter(guide => guide.group === part.group && !guide.parent).map(guide => <Link key={guide.id} href={storyHref(guide.id)} target='_top'>{guide.title}</Link>)}
                    </div>
                </div>)}
            </div>
            <Text className={styles.sectionLead}>
                Records come from a data provider: <code>MemoryDataProvider</code> for data you hold, <code>FetchXmlDataProvider</code> for Dataverse, or a class of your own for any API. Every control reads one, so you can swap the source without touching the UI.
            </Text>
        </section>

        <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Get started</h2>
            <Text className={styles.sectionLead}>Install the package with its data library and Fluent UI 8:</Text>
            <pre className={styles.code}>npm install @talxis/base-controls @talxis/client-libraries @fluentui/react@8.121.5</pre>
            <Text className={styles.sectionLead}>
                Wrap your app once in <code>PcfContextProvider</code> and <code>AppThemeProvider</code>, and call <code>initializeIcons()</code> from Fluent UI once. Then a list of records is a <code>DatasetControl</code> with a grid inside, loading from a provider. This one is live: open Code and change it.
            </Text>
            <GridExampleRunner seedCode={[{ name: 'GridExample.tsx', code: FIRST_LIST }]} tabs={['preview', 'code']} editorHeight='560px' />
        </section>

        <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Change it, cheapest first</h2>
            <ol className={styles.steps}>
                <li><Text><b>Props</b> switch features on and off: editing, totals, colours, views, the height.</Text></li>
                <li><Text><b>Theme and language</b> come from providers around the app. See <Link href={storyHref(guideId('Customise', 'Theming'))} target='_top'>Theming</Link> and <Link href={storyHref(guideId('Customise', 'Languages'))} target='_top'>Languages</Link>.</Text></li>
                <li><Text><b><Link href={storyHref(guideId('Customise', 'Slots'))} target='_top'>Slots</Link></b> redraw one piece, such as a cell or a map pin: call the default with changed props, wrap it, or replace it, and build new pieces from the control's own parts.</Text></li>
                <li><Text><b><Link href={storyHref(guideId('Customise', 'Hooks'))} target='_top'>Hooks</Link></b> change one decision a control makes, such as which rows are locked or what opening a record does.</Text></li>
                <li><Text><b><Link href={storyHref(guideId('Customise', 'Modules'))} target='_top'>Modules</Link></b> add a whole feature: the built-in ones, such as grouping, or one of your own.</Text></li>
                <li><Text><b><Link href={storyHref(guideId('Customise', 'A control of your own'))} target='_top'>A control of your own</Link></b> loads, fails and retries like the library's, when nothing above fits.</Text></li>
            </ol>
        </section>

        <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Example apps</h2>
            <Text className={styles.sectionLead}>Whole apps built from these controls. Click through them, then read and change their code.</Text>
            <div className={styles.apps}>
                {props.apps.map(app => <a key={app.id} className={styles.app} href={storyHref(app.id)} target='_top'>
                    <span className={styles.appIcon}><Icon iconName={app.iconName} /></span>
                    <span className={styles.appText}>
                        <Text styles={{ root: { fontWeight: 600 } }}>{app.title}</Text>
                        <Text variant='small' styles={{ root: { color: theme.semanticColors.bodySubtext } }}>{app.pitch}</Text>
                    </span>
                </a>)}
            </div>
        </section>

        <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Build with AI</h2>
            <Text className={styles.sectionLead}>
                Every example has an "Ask AI to change this" button. It gives you a prompt with the library's manual for the AI chat you use, and applies the reply you paste back. For a coding agent such as Claude Code, Copilot or Cursor, install the same manual into your project:
            </Text>
            <pre className={styles.code}>npx base-controls-agent</pre>
            <div className={styles.actions}>
                <DefaultButton iconProps={{ iconName: 'TestBeaker' }} text='Open the playground' onClick={() => go(props.playgroundId)} />
                <DefaultButton iconProps={{ iconName: 'Robot' }} text='How it works' onClick={() => go(props.buildWithAiId)} />
            </div>
        </section>
    </div>
}
