import React from 'react'
import { DefaultButton, Icon, ITheme, mergeStyleSets, PrimaryButton, Text, useTheme } from '@fluentui/react'
import { IDemo, storyHref } from './demo'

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
            gap: 32,
        },
    },
    hero: {
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        maxWidth: 820,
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
    sectionTitle: {
        display: 'block',
        fontSize: 20,
        fontWeight: 600,
        marginBottom: 4,
    },
    sectionLead: {
        display: 'block',
        marginBottom: 16,
        color: theme.semanticColors.bodySubtext,
    },
    gallery: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: 16,
    },
    card: {
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 12,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        overflow: 'hidden',
        textDecoration: 'none',
        color: 'inherit',
        background: theme.semanticColors.bodyBackground,
        transition: 'box-shadow 120ms, transform 120ms',
        selectors: {
            ':hover': {
                boxShadow: theme.effects.elevation16,
                transform: 'translateY(-2px)',
            },
            ':focus-visible': {
                outline: `2px solid ${theme.palette.themePrimary}`,
            },
        },
    },
    cardBand: {
        height: 88,
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        fontSize: 36,
        color: '#fff',
    },
    cardBody: {
        padding: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        flex: 1,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: 600,
    },
    cardText: {
        color: theme.semanticColors.bodySubtext,
    },
    pills: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 4,
        marginTop: 'auto',
        paddingTop: 8,
    },
    pill: {
        padding: '1px 8px',
        borderRadius: 10,
        fontSize: 11,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        color: theme.semanticColors.bodySubtext,
    },
    ways: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: 16,
    },
    way: {
        padding: 20,
        borderRadius: 12,
        background: theme.palette.neutralLighterAlt,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
    },
    wayIcon: {
        fontSize: 24,
        color: theme.palette.themePrimary,
    },
    command: {
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 13,
        padding: '8px 12px',
        borderRadius: 6,
        background: theme.palette.neutralLight,
        overflowX: 'auto',
        whiteSpace: 'nowrap',
    },
})

export interface IWelcomePageProps {
    demos: IDemo[]
    playgroundId: string
    buildWithAiId: string
}

const go = (storyId: string) => {
    window.open(storyHref(storyId), '_top')
}

/** The front page: what the library builds, the demo gallery, and the ways to change a demo. */
export const WelcomePage = (props: IWelcomePageProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const [flagship] = props.demos

    const renderGallery = (demos: IDemo[]) => <div className={styles.gallery}>
        {demos.map(demo => <a key={demo.id} className={styles.card} href={storyHref(demo.id)} target='_top'>
            <div className={styles.cardBand} style={{ background: demo.color }}><Icon iconName={demo.iconName} /></div>
            <div className={styles.cardBody}>
                <Text className={styles.cardTitle}>{demo.title}</Text>
                <Text className={styles.cardText}>{demo.pitch}</Text>
                <div className={styles.pills}>
                    {demo.features.slice(0, 5).map(feature => <span key={feature} className={styles.pill}>{feature}</span>)}
                </div>
            </div>
        </a>)}
    </div>

    return <div className={styles.root}>
        <div className={styles.hero}>
            <h1 className={styles.title}>Business apps from finished parts</h1>
            <Text className={styles.lead}>
                Base Controls is a React library of the parts business apps are made of: editable grids with views and totals, task plans with a Gantt chart, forms, maps and checklists. They run in your React app and in Power Apps. You put them together, then change any piece without starting over.
            </Text>
            <div className={styles.actions}>
                <PrimaryButton iconProps={{ iconName: flagship.iconName }} text={`Open ${flagship.title}`} onClick={() => go(flagship.id)} />
                <DefaultButton iconProps={{ iconName: 'TestBeaker' }} text='Build something in the playground' onClick={() => go(props.playgroundId)} />
                <DefaultButton iconProps={{ iconName: 'Robot' }} text='Use it with your AI agent' onClick={() => go(props.buildWithAiId)} />
            </div>
        </div>

        <section>
            <Text className={styles.sectionTitle}>See what you can build</Text>
            <Text className={styles.sectionLead}>Finished apps. Click through them, read their code, and ask for changes.</Text>
            {renderGallery(props.demos.filter(demo => demo.group !== 'Make it yours'))}
        </section>

        <section>
            <Text className={styles.sectionTitle}>Make it yours</Text>
            <Text className={styles.sectionLead}>Smaller demos of one thing each: your brand, your language, your own pieces in place of the library's.</Text>
            {renderGallery(props.demos.filter(demo => demo.group === 'Make it yours'))}
        </section>

        <section>
            <Text className={styles.sectionTitle}>Three ways to change a demo</Text>
            <div className={styles.ways}>
                <div className={styles.way}>
                    <Icon iconName='Lightbulb' className={styles.wayIcon} />
                    <Text variant='large'>Ask for a change</Text>
                    <Text>Every demo has an assistant beside it. Ask it for a column, a colour or a whole new screen. It hands your request to the AI chat you already use, and the reply you paste back rewrites the demo. No key needed.</Text>
                </div>
                <div className={styles.way}>
                    <Icon iconName='Code' className={styles.wayIcon} />
                    <Text variant='large'>Edit the code</Text>
                    <Text>Every demo is live TypeScript. Open its code, change a line, and the app updates. Copy it into your project when it does what you need.</Text>
                </div>
                <div className={styles.way}>
                    <Icon iconName='Robot' className={styles.wayIcon} />
                    <Text variant='large'>Give your agent the manual</Text>
                    <Text>One command gives Claude Code, Copilot or Cursor everything about the controls, their slots, hooks and modules:</Text>
                    <code className={styles.command}>npx base-controls-agent</code>
                </div>
            </div>
        </section>
    </div>
}
