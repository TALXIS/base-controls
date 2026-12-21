import React from 'react'
import { DefaultButton, Icon, IconButton, Link, PrimaryButton, Text, useTheme } from '@fluentui/react'
import { IDemo, storyHref } from '../demos/demo'
import { GUIDES, IGuideGroup } from './guide'
import { getIntroductionPageStyles } from './introduction/styles'
import { GridTile } from './introduction/gallery/GridTile'
import { PlanTile } from './introduction/gallery/PlanTile'
import { MapTile } from './introduction/gallery/MapTile'
import { FormTile } from './introduction/gallery/FormTile'
import { ChecklistTile } from './introduction/gallery/ChecklistTile'
import { DealsApp } from './introduction/DealsApp'
import { LazyMount } from './introduction/lazy-mount'
import DEALS_APP from './introduction/DealsApp.tsx?raw'

const INSTALL = 'npm install @talxis/frontend'

interface ITile {
    title: string
    label: string
    iconName: string
    guide: string
    Preview: React.ComponentType
    isScrolling?: boolean
    isTall?: boolean
}

const TILES: ITile[] = [
    { title: 'Grid', label: 'Edit in place, colour by value, total any column', iconName: 'Table', guide: 'Grid', Preview: GridTile, isTall: true },
    { title: 'Task plan and Gantt', label: 'Drag bars, link tasks, plan in a tree', iconName: 'Timeline', guide: 'Task grid and Gantt', Preview: PlanTile, isTall: true },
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

const TOKEN_PATTERN = /('[^']*'|\b(?:import|from|export|const|async|new)\b|<\/?[A-Z][\w.]*|\/?>)/

const go = (storyId: string) => {
    window.open(storyHref(storyId), '_top')
}

export interface IIntroductionPageProps {
    apps: IDemo[]
    playgroundId: string
    buildWithAiId: string
}

/** The landing page: the controls working, and how to start. */
export const IntroductionPage = (props: IIntroductionPageProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getIntroductionPageStyles(theme), [theme])
    const guideId = (group: IGuideGroup, title: string) => GUIDES.find(guide => guide.group === group && guide.title === title && !guide.parent)!.id

    const [isCopied, setIsCopied] = React.useState(false)
    const [isCodeCopied, setIsCodeCopied] = React.useState(false)
    const tokenClass = (token: string) => token.startsWith("'") ? styles.codeString : token.startsWith('<') || token.endsWith('>') ? styles.codeTag : styles.codeKeyword
    const highlight = (code: string) => code.trimEnd().split(TOKEN_PATTERN).map((part, index) => index % 2 === 1
        ? <span key={index} className={tokenClass(part)}>{part}</span>
        : part)

    const copyInstall = async () => {
        await navigator.clipboard.writeText(INSTALL)
        setIsCopied(true)
        window.setTimeout(() => setIsCopied(false), 1500)
    }

    const copyCode = async () => {
        await navigator.clipboard.writeText(DEALS_APP)
        setIsCodeCopied(true)
        window.setTimeout(() => setIsCodeCopied(false), 1500)
    }

    return <div className={styles.root}>
        <header className={styles.section}>
            <div className={styles.heading}>
                <span className={styles.packageName}>@talxis/frontend</span>
                <h1 className={styles.heroTitle}>Business app frontend for Power Apps</h1>
            </div>
            <div className={styles.hero}>
                <Text className={styles.heroText}>
                    Ready-made React components for the screens business apps are made of, so you spend your time on
                    business logic instead of reinventing the flows every business app has, like querying, editing,
                    validating and saving records. Use them in PCF controls for model-driven apps, build a whole code app
                    with them, or add them to any other React app. The package ships with a guide for coding agents, so
                    Claude Code, Copilot, Cursor or Codex know how to build with it from the first prompt.
                </Text>
                <div className={styles.heroActions}>
                    <PrimaryButton iconProps={{ iconName: 'Play' }} text='Play an example app' onClick={() => go(props.apps[0].id)} />
                    <DefaultButton iconProps={{ iconName: 'Table' }} text='Explore the controls' onClick={() => go(guideId('Controls', 'Grid'))} />
                    <div className={styles.install}>
                        <code className={styles.installText}><span className={styles.prompt}>$</span>{INSTALL}</code>
                        <IconButton iconProps={{ iconName: isCopied ? 'CheckMark' : 'Copy' }} title='Copy' ariaLabel='Copy the install command' onClick={copyInstall} />
                    </div>
                </div>
            </div>
        </header>

        <section className={styles.section} aria-label='The controls'>
            <h2 className={styles.sectionTitle}>The controls</h2>
            {TILES.map(tile => <div key={tile.title} className={styles.tile}>
                <div className={[styles.tilePreview, tile.isScrolling && styles.tileScroll, tile.isTall && styles.tileTall].filter(Boolean).join(' ')}><LazyMount><tile.Preview /></LazyMount></div>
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
                    <Text className={styles.tileLabel}>In memory, Dataverse or your own API, through @talxis/frontend/data.</Text>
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
                    <code className={styles.cardCode}>npx talxis-frontend-agent</code>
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
                <Text className={styles.sectionLead}>Wrap your app in App once, then render any control.</Text>
            </div>
            <div className={styles.start}>
                <div className={styles.startCode}>
                    <div className={styles.codeHeader}>
                        <Icon iconName='FileCode' />
                        <span className={styles.codeFile}>src/DealsApp.tsx</span>
                        <IconButton iconProps={{ iconName: isCodeCopied ? 'CheckMark' : 'Copy' }} title='Copy' ariaLabel='Copy the file' onClick={copyCode} />
                    </div>
                    <pre className={styles.code}>{highlight(DEALS_APP)}</pre>
                </div>
                <div className={styles.startPreview}><LazyMount><DealsApp /></LazyMount></div>
            </div>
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
