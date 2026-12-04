import React from 'react'
import { DefaultButton, Icon, IconButton, Link, PrimaryButton, Stack, Text, useTheme } from '@fluentui/react'
import { GridExampleRunner } from '../grid/GridExampleRunner'
import { IDemo, storyHref } from '../demos/demo'
import { GUIDES, IGuideGroup } from './guide'
import { StartSteps } from './introduction/StartSteps'
import { getIntroductionPageStyles } from './introduction/styles'
import { GridTile } from './introduction/gallery/GridTile'
import { PlanTile } from './introduction/gallery/PlanTile'
import { MapTile } from './introduction/gallery/MapTile'
import { FormTile } from './introduction/gallery/FormTile'
import { ChecklistTile } from './introduction/gallery/ChecklistTile'
import FIRST_LIST from './introduction/GridExample.tsx?raw'

const INSTALL = 'npm install @talxis/base-controls @talxis/client-libraries'

type ICodeToken = ['keyword' | 'tag' | 'string' | 'text', string]

const MAIN_TSX: ICodeToken[][] = [
    [['keyword', 'import'], ['text', ' { App, DatasetControl, ClientSideGrid } '], ['keyword', 'from'], ['string', " '@talxis/base-controls'"]],
    [],
    [['text', 'ReactDOM.render('], ['tag', '<App>'], ['text', '']],
    [['text', '    '], ['tag', '<DatasetControl'], ['text', ' onLoad={loadDeals}'], ['tag', '>']],
    [['text', '        '], ['tag', '<DatasetControl.Body>']],
    [['text', '            '], ['tag', '<ClientSideGrid />']],
    [['text', '        '], ['tag', '</DatasetControl.Body>']],
    [['text', '    '], ['tag', '</DatasetControl>']],
    [['tag', '</App>'], ['text', ', root)']],
]

interface ITile {
    title: string
    label: string
    iconName: string
    guide: string
    Preview: React.ComponentType
    isScrolling?: boolean
}

const TILES: ITile[] = [
    { title: 'Grid', label: 'Edit in place, colour by value, total any column', iconName: 'Table', guide: 'Grid', Preview: GridTile },
    { title: 'Task plan and Gantt', label: 'Drag bars, link tasks, plan in a tree', iconName: 'Timeline', guide: 'Task grid and Gantt', Preview: PlanTile },
    { title: 'Map', label: 'Records as pins, in sync with a list', iconName: 'MapPin', guide: 'Map', Preview: MapTile },
    { title: 'Form and fields', label: 'A field for every data type, with validation', iconName: 'ContactCard', guide: 'Form', Preview: FormTile, isScrolling: true },
    { title: 'Checklist', label: 'Tick, rename and reorder over any data', iconName: 'CheckList', guide: 'Checklist', Preview: ChecklistTile },
]

const RUNGS: { title: string, cost: string, guide?: string }[] = [
    { title: 'Props', cost: 'one line' },
    { title: 'Theming', cost: 'a provider', guide: 'Theming' },
    { title: 'Slots', cost: 'redraw a piece', guide: 'Slots' },
    { title: 'Hooks', cost: 'change a decision', guide: 'Hooks' },
    { title: 'Modules', cost: 'add a feature', guide: 'Modules' },
    { title: 'A control of your own', cost: 'build it', guide: 'A control of your own' },
]

const go = (storyId: string) => {
    window.open(storyHref(storyId), '_top')
}

const countGuides = (group: IGuideGroup) => GUIDES.filter(guide => guide.group === group && !guide.parent).length

export interface IIntroductionPageProps {
    apps: IDemo[]
    playgroundId: string
    buildWithAiId: string
}

/** The landing page: the controls working, and how to start. */
export const IntroductionPage = (props: IIntroductionPageProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getIntroductionPageStyles(theme), [theme])
    const [isCopied, setIsCopied] = React.useState(false)
    const guideId = (group: IGuideGroup, title: string) => GUIDES.find(guide => guide.group === group && guide.title === title && !guide.parent)!.id
    const tokenClass = { keyword: styles.codeKeyword, tag: styles.codeTag, string: styles.codeString, text: undefined }

    const copyInstall = async () => {
        await navigator.clipboard.writeText(INSTALL)
        setIsCopied(true)
        window.setTimeout(() => setIsCopied(false), 1500)
    }

    const facts = [
        { value: countGuides('Controls'), label: 'controls' },
        { value: countGuides('Fields'), label: 'field types' },
        { value: countGuides('Customise'), label: 'ways to customise' },
        { value: props.apps.length, label: 'example apps' },
    ]

    return <div className={styles.root}>
        <header className={styles.hero}>
            <div className={styles.heroText}>
                <Text className={styles.eyebrow}>React component library</Text>
                <h1 className={styles.title}>Base Controls</h1>
                <Text className={styles.tagline}>Grids, Gantt charts, forms and maps over one data layer. Change any piece.</Text>
                <Stack horizontal wrap tokens={{ childrenGap: 8 }}>
                    <PrimaryButton className={styles.heroButton} iconProps={{ iconName: 'Play' }} text='Play an example app' onClick={() => go(props.apps[0].id)} />
                    <DefaultButton className={styles.heroButton} iconProps={{ iconName: 'Table' }} text='Explore the controls' onClick={() => go(guideId('Controls', 'Grid'))} />
                </Stack>
                <div className={styles.install}>
                    <code className={styles.installText}><span className={styles.prompt}>$</span>{INSTALL}</code>
                    <IconButton iconProps={{ iconName: isCopied ? 'CheckMark' : 'Copy' }} title='Copy' ariaLabel='Copy the install command' onClick={copyInstall} />
                </div>
            </div>
            <div className={styles.codeCard}>
                <div className={styles.codeHeader}><Icon iconName='FileCode' />src/main.tsx</div>
                <pre className={styles.code}>{MAIN_TSX.map((line, index) => <div key={index}>
                    {line.length === 0 ? ' ' : line.map(([kind, text], tokenIndex) => <span key={tokenIndex} className={tokenClass[kind]}>{text}</span>)}
                </div>)}</pre>
            </div>
        </header>

        <div className={styles.facts}>
            {facts.map(fact => <div key={fact.label} className={styles.fact}>
                <Text className={styles.factValue}>{fact.value}</Text>
                <Text className={styles.factLabel}>{fact.label}</Text>
            </div>)}
        </div>

        <section className={styles.section} aria-label='The controls'>
            <div className={styles.sectionHead}>
                <h2 className={styles.sectionTitle}>The controls</h2>
                <Text className={styles.sectionLead}>Every one below is live: click, edit and drag.</Text>
            </div>
            {TILES.map(tile => <div key={tile.title} className={styles.tile}>
                <div className={tile.isScrolling ? `${styles.tilePreview} ${styles.tileScroll}` : styles.tilePreview}><tile.Preview /></div>
                <a className={styles.tileFooter} href={storyHref(guideId('Controls', tile.guide))} target='_top'>
                    <span className={styles.iconSquare}><Icon iconName={tile.iconName} /></span>
                    <span className={styles.tileText}>
                        <Text className={styles.tileTitle}>{tile.title}</Text>
                        <Text className={styles.tileLabel}>{tile.label}</Text>
                    </span>
                    <span className={styles.tileAction}>Open the guide<Icon iconName='ChevronRight' /></span>
                </a>
            </div>)}
            <div className={styles.dataLayer}>
                <span className={styles.iconSquare}><Icon iconName='Database' /></span>
                <span className={styles.tileText}>
                    <Text className={styles.tileTitle}>One data layer under every control</Text>
                    <Text className={styles.tileLabel}>In memory, Dataverse or your own API, through @talxis/client-libraries.</Text>
                </span>
                <Link href={storyHref(guideId('Controls', 'Dataset control'))} target='_top'>Data providers</Link>
            </div>
        </section>

        <section className={styles.section} aria-label='Customise'>
            <div className={styles.sectionHead}>
                <h2 className={styles.sectionTitle}>Make it yours</h2>
                <Text className={styles.sectionLead}>Change any piece, from a prop to a control of your own. Start with the cheapest.</Text>
            </div>
            <div className={styles.tile}>
                <div className={styles.tilePreview}>
                    <div className={styles.ladder}>
                        {RUNGS.map((rung, index) => <a
                            key={rung.title}
                            className={styles.rung}
                            href={rung.guide ? storyHref(guideId('Customise', rung.guide)) : undefined}
                            target='_top'
                            style={{ width: `${50 + index * 10}%`, background: `color-mix(in srgb, ${theme.palette.themePrimary} ${45 + index * 11}%, ${theme.palette.themeDarker})` }}>
                            {rung.title}<span className={styles.rungCost}>{rung.cost}</span>
                        </a>)}
                    </div>
                </div>
                <a className={styles.tileFooter} href={storyHref(guideId('Customise', 'Slots'))} target='_top'>
                    <span className={styles.iconSquare}><Icon iconName='Edit' /></span>
                    <span className={styles.tileText}>
                        <Text className={styles.tileTitle}>Customise</Text>
                        <Text className={styles.tileLabel}>Each step does more and costs more code</Text>
                    </span>
                    <span className={styles.tileAction}>Open the guide<Icon iconName='ChevronRight' /></span>
                </a>
            </div>
            <div className={styles.portals}>
                <a className={styles.card} href={storyHref(props.buildWithAiId)} target='_top'>
                    <span className={styles.iconSquare}><Icon iconName='Robot' /></span>
                    <Text className={styles.cardTitle}>Build with AI</Text>
                    <Text className={styles.tileLabel}>Your coding agent learns every control, prop and pattern.</Text>
                    <code className={styles.cardCode}>npx base-controls-agent</code>
                </a>
                <a className={styles.card} href={storyHref(props.playgroundId)} target='_top'>
                    <span className={styles.iconSquare}><Icon iconName='TestBeaker' /></span>
                    <Text className={styles.cardTitle}>Playground</Text>
                    <Text className={styles.tileLabel}>Write an app in the browser and run it, nothing to install.</Text>
                    <code className={styles.cardCode}>Opens in this tab</code>
                </a>
            </div>
        </section>

        <section className={styles.section} aria-label='Start a new app'>
            <div className={styles.sectionHead}>
                <h2 className={styles.sectionTitle}>Start a new app</h2>
                <Text className={styles.sectionLead}>Six steps from an empty folder to a running grid.</Text>
            </div>
            <StartSteps firstList={FIRST_LIST} renderFirstList={() => <GridExampleRunner seedCode={[{ name: 'GridExample.tsx', code: FIRST_LIST }]} tabs={['preview', 'code']} editorHeight='480px' />} />
        </section>

        <section className={styles.section} aria-label='Example apps'>
            <div className={styles.sectionHead}>
                <h2 className={styles.sectionTitle}>Example apps</h2>
                <Text className={styles.sectionLead}>Whole apps built from the controls, each with a guided tour.</Text>
            </div>
            <div className={styles.apps}>
                {props.apps.map(app => <a key={app.id} className={styles.card} href={storyHref(app.id)} target='_top'>
                    <span className={styles.appIcon}><Icon iconName={app.iconName} /></span>
                    <Text className={styles.cardTitle}>{app.title}</Text>
                    <Text className={styles.tileLabel}>{app.tagline}</Text>
                    <Text className={styles.appFeatures}>{app.features.slice(0, 4).join(' · ')}</Text>
                    <span className={styles.appAction}>{app.demo?.steps ? 'Play the tour' : 'Open the app'}<Icon iconName='ChevronRight' /></span>
                </a>)}
            </div>
        </section>
    </div>
}
