import React from 'react'
import { DefaultButton, Icon, ITheme, Link, mergeStyleSets, Text, useTheme } from '@fluentui/react'
import { GridExampleRunner } from '../grid/GridExampleRunner'
import { IDemo, storyHref } from '../demos/demo'
import { GUIDES, IGuideGroup } from './guide'
import { StartSteps } from './introduction/StartSteps'
import { GridTile } from './introduction/gallery/GridTile'
import { PlanTile } from './introduction/gallery/PlanTile'
import { MapTile } from './introduction/gallery/MapTile'
import { FormTile } from './introduction/gallery/FormTile'
import { ChecklistTile } from './introduction/gallery/ChecklistTile'
import FIRST_LIST from './introduction/GridExample.tsx?raw'

const getStyles = (theme: ITheme) => mergeStyleSets({
    root: {
        maxWidth: 1280,
        margin: '0 auto',
        padding: '24px 24px 64px',
        display: 'flex',
        flexDirection: 'column',
        gap: 56,
        color: theme.semanticColors.bodyText,
        '@media (max-width: 640px)': {
            padding: '12px 12px 48px',
            gap: 40,
        },
    },
    hero: {
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 16,
        padding: '56px 48px',
        borderRadius: 20,
        color: '#ffffff',
        background: `radial-gradient(circle at 85% 15%, ${theme.palette.themeTertiary} 0, transparent 45%), linear-gradient(135deg, ${theme.palette.themeDarker}, ${theme.palette.themePrimary})`,
        boxShadow: theme.effects.elevation16,
        '@media (max-width: 640px)': {
            padding: '32px 20px',
        },
    },
    title: {
        margin: 0,
        fontSize: 56,
        lineHeight: 60,
        fontWeight: 800,
        letterSpacing: -1,
        '@media (max-width: 640px)': {
            fontSize: 38,
            lineHeight: 44,
        },
    },
    tagline: {
        fontSize: 22,
        lineHeight: 30,
        color: 'rgba(255, 255, 255, 0.9)',
        '@media (max-width: 640px)': {
            fontSize: 18,
            lineHeight: 26,
        },
    },
    heroActions: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 10,
        marginTop: 8,
    },
    heroPrimary: {
        height: 40,
        borderRadius: 20,
        border: 'none',
        color: theme.palette.themeDarker,
        background: '#ffffff',
        selectors: {
            ':hover': { color: theme.palette.themeDarker, background: 'rgba(255, 255, 255, 0.9)' },
            ':active': { color: theme.palette.themeDarker, background: 'rgba(255, 255, 255, 0.8)' },
        },
    },
    heroSecondary: {
        height: 40,
        borderRadius: 20,
        color: '#ffffff',
        background: 'rgba(255, 255, 255, 0.12)',
        borderColor: 'rgba(255, 255, 255, 0.6)',
        selectors: {
            ':hover': { color: '#ffffff', background: 'rgba(255, 255, 255, 0.22)' },
            ':active': { color: '#ffffff', background: 'rgba(255, 255, 255, 0.3)' },
        },
    },
    install: {
        marginTop: 8,
        padding: '6px 14px',
        borderRadius: 8,
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 13,
        color: '#ffffff',
        background: 'rgba(0, 0, 0, 0.25)',
        maxWidth: '100%',
        overflowX: 'auto',
        whiteSpace: 'nowrap',
    },
    hosts: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8,
    },
    host: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '4px 12px',
        borderRadius: 14,
        fontSize: 13,
        fontWeight: 600,
        background: 'rgba(255, 255, 255, 0.16)',
    },
    section: {
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
    },
    sectionTitle: {
        margin: 0,
        fontSize: 28,
        fontWeight: 700,
    },
    gallery: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 380px), 1fr))',
        gap: 20,
    },
    tile: {
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 14,
        overflow: 'hidden',
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        background: theme.semanticColors.bodyBackground,
        boxShadow: theme.effects.elevation8,
    },
    tilePreview: {
        height: 280,
        padding: 8,
        overflow: 'hidden',
        borderBottom: `1px solid ${theme.semanticColors.bodyDivider}`,
    },
    tileScroll: {
        overflowY: 'auto',
    },
    tileFooter: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '12px 16px',
        textDecoration: 'none',
        color: 'inherit',
        selectors: {
            ':hover': { background: theme.palette.neutralLighterAlt },
            ':focus-visible': { outline: `2px solid ${theme.palette.themePrimary}`, outlineOffset: -2 },
        },
    },
    tileIcon: {
        flex: '0 0 auto',
        width: 36,
        height: 36,
        borderRadius: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 18,
        color: theme.palette.themePrimary,
        background: theme.palette.themeLighterAlt,
    },
    tileText: {
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minWidth: 0,
    },
    tileTitle: {
        fontWeight: 600,
        fontSize: 16,
    },
    tileLabel: {
        fontSize: 13,
        color: theme.semanticColors.bodySubtext,
    },
    tileArrow: {
        color: theme.palette.themePrimary,
    },
    ladder: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        gap: 6,
        height: '100%',
        padding: '8px 8px 0',
        boxSizing: 'border-box',
    },
    rung: {
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '7px 12px',
        borderRadius: 8,
        textDecoration: 'none',
        fontWeight: 600,
        color: theme.palette.white,
        selectors: {
            ':hover': { filter: 'brightness(1.1)' },
            ':focus-visible': { outline: `2px solid ${theme.palette.themePrimary}`, outlineOffset: 2 },
        },
    },
    rungCost: {
        marginLeft: 'auto',
        fontSize: 12,
        fontWeight: 400,
        opacity: 0.85,
    },
    dataLine: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 8,
        fontSize: 15,
        color: theme.semanticColors.bodySubtext,
    },
    portals: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
        gap: 20,
    },
    portal: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 12,
        padding: 28,
        borderRadius: 16,
        textDecoration: 'none',
        color: theme.palette.white,
        boxShadow: theme.effects.elevation8,
        selectors: {
            ':hover': { boxShadow: theme.effects.elevation16 },
            ':focus-visible': { outline: `3px solid ${theme.palette.themePrimary}`, outlineOffset: 2 },
        },
    },
    portalIcon: {
        fontSize: 32,
    },
    portalTitle: {
        fontSize: 24,
        fontWeight: 700,
        color: 'inherit',
    },
    portalLabel: {
        fontSize: 15,
        color: 'rgba(255, 255, 255, 0.9)',
    },
    portalCode: {
        padding: '4px 10px',
        borderRadius: 6,
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 13,
        background: 'rgba(0, 0, 0, 0.25)',
    },
    apps: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))',
        gap: 16,
    },
    app: {
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        padding: 18,
        borderRadius: 14,
        textDecoration: 'none',
        color: 'inherit',
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        background: theme.semanticColors.bodyBackground,
        boxShadow: theme.effects.elevation4,
        selectors: {
            ':hover': { boxShadow: theme.effects.elevation16 },
            ':focus-visible': { outline: `2px solid ${theme.palette.themePrimary}` },
        },
    },
    appHead: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
    },
    appIcon: {
        flex: '0 0 auto',
        width: 44,
        height: 44,
        borderRadius: 12,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 22,
        color: theme.palette.white,
        background: `linear-gradient(135deg, ${theme.palette.themeDark}, ${theme.palette.themeTertiary})`,
    },
    appChips: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 4,
    },
    appChip: {
        padding: '2px 8px',
        borderRadius: 10,
        fontSize: 11,
        color: theme.semanticColors.bodySubtext,
        background: theme.palette.neutralLighter,
    },
    appPlay: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        marginTop: 'auto',
        fontSize: 13,
        fontWeight: 600,
        color: theme.palette.themePrimary,
    },
})

interface ITile {
    title: string
    label: string
    iconName: string
    group: IGuideGroup
    guide: string
    Preview: React.ComponentType
    isScrolling?: boolean
}

const TILES: ITile[] = [
    { title: 'Grid', label: 'Edit, colour and total', iconName: 'Table', group: 'Controls', guide: 'Grid', Preview: GridTile },
    { title: 'Task plan and Gantt', label: 'Drag bars, link tasks', iconName: 'Timeline', group: 'Controls', guide: 'Task grid and Gantt', Preview: PlanTile },
    { title: 'Map', label: 'Records as pins', iconName: 'MapPin', group: 'Controls', guide: 'Map', Preview: MapTile },
    { title: 'Form and fields', label: 'A field for every data type', iconName: 'ContactCard', group: 'Controls', guide: 'Form', Preview: FormTile, isScrolling: true },
    { title: 'Checklist', label: 'Tick, rename, reorder', iconName: 'CheckList', group: 'Controls', guide: 'Checklist', Preview: ChecklistTile },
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

export interface IIntroductionPageProps {
    apps: IDemo[]
    playgroundId: string
    buildWithAiId: string
}

/** The landing page: what the library draws, how it is layered, and how to start. */
export const IntroductionPage = (props: IIntroductionPageProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const guideId = (group: IGuideGroup, title: string) => GUIDES.find(guide => guide.group === group && guide.title === title && !guide.parent)!.id

    return <div className={styles.root}>
        <header className={styles.hero}>
            <div className={styles.hosts}>
                <span className={styles.host}><Icon iconName='Code' />React 16.8 and 17</span>
            </div>
            <h1 className={styles.title}>Base Controls</h1>
            <Text className={styles.tagline}>Business UI for React, ready to ship.</Text>
            <div className={styles.heroActions}>
                <DefaultButton className={styles.heroPrimary} iconProps={{ iconName: 'Play' }} text='Play an example app' onClick={() => go(props.apps[0].id)} />
                <DefaultButton className={styles.heroSecondary} iconProps={{ iconName: 'Table' }} text='Explore the controls' onClick={() => go(guideId('Controls', 'Grid'))} />
                <DefaultButton className={styles.heroSecondary} iconProps={{ iconName: 'Robot' }} text='Build with AI' onClick={() => go(props.buildWithAiId)} />
                <DefaultButton className={styles.heroSecondary} iconProps={{ iconName: 'TestBeaker' }} text='Playground' onClick={() => go(props.playgroundId)} />
            </div>
            <code className={styles.install}>npm install @talxis/base-controls @talxis/client-libraries</code>
        </header>

        <section className={styles.section} aria-label='What it draws'>
            <h2 className={styles.sectionTitle}>What it draws</h2>
            <div className={styles.gallery}>
                {TILES.map(tile => <div key={tile.title} className={styles.tile}>
                    <div className={tile.isScrolling ? `${styles.tilePreview} ${styles.tileScroll}` : styles.tilePreview}><tile.Preview /></div>
                    <a className={styles.tileFooter} href={storyHref(guideId(tile.group, tile.guide))} target='_top'>
                        <span className={styles.tileIcon}><Icon iconName={tile.iconName} /></span>
                        <span className={styles.tileText}>
                            <Text className={styles.tileTitle}>{tile.title}</Text>
                            <Text className={styles.tileLabel}>{tile.label}</Text>
                        </span>
                        <Icon iconName='ChevronRight' className={styles.tileArrow} />
                    </a>
                </div>)}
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
                        <span className={styles.tileIcon}><Icon iconName='Edit' /></span>
                        <span className={styles.tileText}>
                            <Text className={styles.tileTitle}>Customise</Text>
                            <Text className={styles.tileLabel}>Change any piece, cheapest first</Text>
                        </span>
                        <Icon iconName='ChevronRight' className={styles.tileArrow} />
                    </a>
                </div>
            </div>
            <Text className={styles.dataLine}>
                <Icon iconName='Database' className={styles.tileArrow} />
                Data comes from <code>@talxis/client-libraries</code>: in memory, Dataverse or your own API.
                <Link href={storyHref(guideId('Controls', 'Dataset control'))} target='_top'>Data providers</Link>
            </Text>
        </section>

        <div className={styles.portals}>
            <a className={styles.portal} href={storyHref(props.buildWithAiId)} target='_top' style={{ background: 'linear-gradient(135deg, #5b2a86, #8764b8)' }}>
                <Icon iconName='Robot' className={styles.portalIcon} />
                <Text className={styles.portalTitle}>Build with AI</Text>
                <Text className={styles.portalLabel}>Your coding agent learns every prop.</Text>
                <code className={styles.portalCode}>npx base-controls-agent</code>
            </a>
            <a className={styles.portal} href={storyHref(props.playgroundId)} target='_top' style={{ background: 'linear-gradient(135deg, #004e4f, #038387)' }}>
                <Icon iconName='TestBeaker' className={styles.portalIcon} />
                <Text className={styles.portalTitle}>Playground</Text>
                <Text className={styles.portalLabel}>Write an app in the browser and run it.</Text>
                <code className={styles.portalCode}>no install</code>
            </a>
        </div>

        <section className={styles.section} aria-label='Start a new app'>
            <h2 className={styles.sectionTitle}>Start a new app</h2>
            <StartSteps firstList={FIRST_LIST} renderFirstList={() => <GridExampleRunner seedCode={[{ name: 'GridExample.tsx', code: FIRST_LIST }]} tabs={['preview', 'code']} editorHeight='480px' />} />
        </section>

        <section className={styles.section} aria-label='Example apps'>
            <h2 className={styles.sectionTitle}>Example apps</h2>
            <div className={styles.apps}>
                {props.apps.map(app => <a key={app.id} className={styles.app} href={storyHref(app.id)} target='_top'>
                    <span className={styles.appHead}>
                        <span className={styles.appIcon}><Icon iconName={app.iconName} /></span>
                        <span>
                            <Text block className={styles.tileTitle}>{app.title}</Text>
                            <Text block className={styles.tileLabel}>{app.tagline}</Text>
                        </span>
                    </span>
                    <span className={styles.appChips}>
                        {app.features.slice(0, 4).map(feature => <span key={feature} className={styles.appChip}>{feature}</span>)}
                    </span>
                    {app.demo?.steps && <span className={styles.appPlay}><Icon iconName='Play' />Guided tour</span>}
                </a>)}
            </div>
        </section>
    </div>
}
