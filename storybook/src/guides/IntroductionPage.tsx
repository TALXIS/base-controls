import React from 'react'
import { DefaultButton, DocumentCard, DocumentCardDetails, DocumentCardTitle, DocumentCardType, Icon, ITheme, Link, mergeStyleSets, PrimaryButton, Stack, Text, useTheme } from '@fluentui/react'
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
        padding: '40px 24px 64px',
        color: theme.semanticColors.bodyText,
        '@media (max-width: 640px)': {
            padding: '20px 12px 48px',
        },
    },
    title: {
        ...theme.fonts.superLarge,
        margin: 0,
        fontWeight: 600,
        '@media (max-width: 640px)': {
            ...theme.fonts.xxLarge,
            fontWeight: 600,
        },
    },
    tagline: {
        ...theme.fonts.xLarge,
        fontWeight: 400,
        color: theme.semanticColors.bodySubtext,
    },
    code: {
        ...theme.fonts.small,
        display: 'inline-block',
        maxWidth: '100%',
        boxSizing: 'border-box',
        padding: '4px 8px',
        borderRadius: theme.effects.roundedCorner2,
        overflowX: 'auto',
        whiteSpace: 'nowrap',
        fontFamily: 'Consolas, Menlo, monospace',
        background: theme.palette.neutralLighter,
    },
    sectionTitle: {
        ...theme.fonts.xxLarge,
        margin: 0,
        fontWeight: 600,
    },
    controlTitle: {
        ...theme.fonts.xLarge,
        margin: 0,
        fontWeight: 600,
    },
    icon: {
        fontSize: 20,
        color: theme.palette.themePrimary,
    },
    subtext: {
        color: theme.semanticColors.bodySubtext,
    },
    preview: {
        height: 320,
        padding: 8,
        overflow: 'hidden',
        boxSizing: 'border-box',
        borderRadius: theme.effects.roundedCorner4,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
    },
    scrolling: {
        overflowY: 'auto',
    },
    cards: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
        gap: 16,
    },
    card: {
        maxWidth: 'none',
        minWidth: 0,
    },
})

interface ITile {
    title: string
    label: string
    iconName: string
    guide: string
    Preview: React.ComponentType
    isScrolling?: boolean
}

const TILES: ITile[] = [
    { title: 'Grid', label: 'Edit, colour and total', iconName: 'Table', guide: 'Grid', Preview: GridTile },
    { title: 'Task plan and Gantt', label: 'Drag bars, link tasks', iconName: 'Timeline', guide: 'Task grid and Gantt', Preview: PlanTile },
    { title: 'Map', label: 'Records as pins', iconName: 'MapPin', guide: 'Map', Preview: MapTile },
    { title: 'Form and fields', label: 'A field for every data type', iconName: 'ContactCard', guide: 'Form', Preview: FormTile, isScrolling: true },
    { title: 'Checklist', label: 'Tick, rename, reorder', iconName: 'CheckList', guide: 'Checklist', Preview: ChecklistTile },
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

/** The landing page: the controls working, and how to start. */
export const IntroductionPage = (props: IIntroductionPageProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const guideId = (group: IGuideGroup, title: string) => GUIDES.find(guide => guide.group === group && guide.title === title && !guide.parent)!.id

    const renderCard = (key: string, href: string, iconName: string, title: string, label: string) => <DocumentCard key={key} className={styles.card} type={DocumentCardType.compact} onClickHref={href} onClickTarget='_top'>
        <Stack horizontal verticalAlign='center' tokens={{ padding: '0 0 0 16px' }}><Icon iconName={iconName} className={styles.icon} /></Stack>
        <DocumentCardDetails>
            <DocumentCardTitle title={title} shouldTruncate />
            <DocumentCardTitle title={label} shouldTruncate showAsSecondaryTitle />
        </DocumentCardDetails>
    </DocumentCard>

    return <Stack className={styles.root} tokens={{ childrenGap: 48 }}>
        <Stack horizontalAlign='start' tokens={{ childrenGap: 12 }}>
            <h1 className={styles.title}>Base Controls</h1>
            <Text className={styles.tagline}>Business UI for React, ready to ship.</Text>
            <Stack horizontal wrap tokens={{ childrenGap: 8 }}>
                <PrimaryButton iconProps={{ iconName: 'Play' }} text='Play an example app' onClick={() => go(props.apps[0].id)} />
                <DefaultButton iconProps={{ iconName: 'Table' }} text='Explore the controls' onClick={() => go(guideId('Controls', 'Grid'))} />
                <DefaultButton iconProps={{ iconName: 'Robot' }} text='Build with AI' onClick={() => go(props.buildWithAiId)} />
                <DefaultButton iconProps={{ iconName: 'TestBeaker' }} text='Playground' onClick={() => go(props.playgroundId)} />
            </Stack>
            <code className={styles.code}>npm install @talxis/base-controls @talxis/client-libraries</code>
        </Stack>

        <Stack as='section' aria-label='Controls' tokens={{ childrenGap: 32 }}>
            <h2 className={styles.sectionTitle}>Controls</h2>
            {TILES.map(tile => <Stack key={tile.title} tokens={{ childrenGap: 8 }}>
                <Stack horizontal wrap verticalAlign='center' tokens={{ childrenGap: 12 }}>
                    <Icon iconName={tile.iconName} className={styles.icon} />
                    <h3 className={styles.controlTitle}>{tile.title}</h3>
                    <Text className={styles.subtext}>{tile.label}</Text>
                    <Link href={storyHref(guideId('Controls', tile.guide))} target='_top'>Open the guide</Link>
                </Stack>
                <div className={tile.isScrolling ? `${styles.preview} ${styles.scrolling}` : styles.preview}><tile.Preview /></div>
            </Stack>)}
            <Text>
                Data comes from <code className={styles.code}>@talxis/client-libraries</code>: in memory, Dataverse or your own API. <Link href={storyHref(guideId('Controls', 'Dataset control'))} target='_top'>Data providers</Link>
            </Text>
        </Stack>

        <Stack as='section' aria-label='Customise' tokens={{ childrenGap: 12 }}>
            <h2 className={styles.sectionTitle}>Customise, cheapest first</h2>
            {RUNGS.map((rung, index) => <Stack key={rung.title} horizontal wrap verticalAlign='baseline' tokens={{ childrenGap: 12 }}>
                <Text className={styles.subtext}>{index + 1}</Text>
                {rung.guide ? <Link href={storyHref(guideId('Customise', rung.guide))} target='_top'>{rung.title}</Link> : <Text>{rung.title}</Text>}
                <Text className={styles.subtext}>{rung.cost}</Text>
            </Stack>)}
        </Stack>

        <div className={styles.cards}>
            {renderCard('ai', storyHref(props.buildWithAiId), 'Robot', 'Build with AI', 'npx base-controls-agent')}
            {renderCard('playground', storyHref(props.playgroundId), 'TestBeaker', 'Playground', 'Write an app in the browser')}
        </div>

        <Stack as='section' aria-label='Start a new app' tokens={{ childrenGap: 16 }}>
            <h2 className={styles.sectionTitle}>Start a new app</h2>
            <StartSteps firstList={FIRST_LIST} renderFirstList={() => <GridExampleRunner seedCode={[{ name: 'GridExample.tsx', code: FIRST_LIST }]} tabs={['preview', 'code']} editorHeight='480px' />} />
        </Stack>

        <Stack as='section' aria-label='Example apps' tokens={{ childrenGap: 16 }}>
            <h2 className={styles.sectionTitle}>Example apps</h2>
            <div className={styles.cards}>
                {props.apps.map(app => renderCard(app.id, storyHref(app.id), app.iconName, app.title, app.tagline))}
            </div>
        </Stack>
    </Stack>
}
