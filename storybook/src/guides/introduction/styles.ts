import { ITheme, mergeStyleSets } from '@fluentui/react'

const TILE_RADIUS = 14
const MONOSPACE = 'Consolas, Menlo, monospace'

export const getIntroductionPageStyles = (theme: ITheme) => {
    const tile = {
        borderRadius: TILE_RADIUS,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        background: theme.semanticColors.bodyBackground,
        boxShadow: theme.effects.elevation8,
    }
    const iconSquare = {
        flex: '0 0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 32,
        height: 32,
        borderRadius: 6,
        fontSize: 16,
        color: theme.palette.themePrimary,
        background: theme.palette.themeLighterAlt,
    }
    const focusRing = {
        ':focus-visible': { outline: `2px solid ${theme.palette.themePrimary}`, outlineOffset: 2 },
    }
    return mergeStyleSets({
        root: {
            display: 'flex',
            flexDirection: 'column',
            gap: 40,
            maxWidth: 1200,
            margin: '0 auto',
            padding: '24px 24px 64px',
            color: theme.semanticColors.bodyText,
            '@media (max-width: 640px)': {
                gap: 48,
                padding: '16px 12px 48px',
            },
        },
        hero: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 16,
        },
        heading: {
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
        },
        packageName: {
            fontFamily: MONOSPACE,
            fontSize: 14,
            fontWeight: 600,
            color: theme.palette.themePrimary,
        },
        heroTitle: {
            margin: 0,
            ...theme.fonts.xxLarge,
            lineHeight: '1.25',
            fontWeight: 600,
            '@media (max-width: 640px)': {
                ...theme.fonts.xLarge,
            },
        },
        heroText: {
            ...theme.fonts.large,
            fontWeight: 400,
            lineHeight: '1.55',
            color: theme.semanticColors.bodyText,
        },
        heroActions: {
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            marginTop: 8,
        },
        install: {
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            maxWidth: '100%',
            boxSizing: 'border-box',
            padding: '0 0 0 12px',
            borderRadius: theme.effects.roundedCorner4,
            border: `1px solid ${theme.semanticColors.bodyDivider}`,
            background: theme.palette.neutralLighterAlt,
        },
        installText: {
            overflowX: 'auto',
            whiteSpace: 'nowrap',
            fontFamily: MONOSPACE,
            fontSize: 13,
        },
        prompt: {
            marginRight: 8,
            userSelect: 'none',
            color: theme.palette.neutralSecondary,
        },
        start: {
            ...tile,
            display: 'flex',
            overflow: 'hidden',
            '@media (max-width: 960px)': {
                flexDirection: 'column',
            },
        },
        startCode: {
            flex: '1 1 0',
            minWidth: 0,
            borderRight: `1px solid ${theme.semanticColors.bodyDivider}`,
            background: theme.palette.neutralLighterAlt,
            '@media (max-width: 960px)': {
                borderRight: 'none',
                borderBottom: `1px solid ${theme.semanticColors.bodyDivider}`,
            },
        },
        codeHeader: {
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '0 4px 0 16px',
            borderBottom: `1px solid ${theme.semanticColors.bodyDivider}`,
            fontFamily: MONOSPACE,
            fontSize: 12,
            color: theme.semanticColors.bodyText,
        },
        codeFile: {
            flex: 1,
        },
        code: {
            margin: 0,
            padding: 16,
            overflowX: 'auto',
            fontFamily: MONOSPACE,
            fontSize: 12,
            lineHeight: 18,
            color: theme.semanticColors.bodyText,
        },
        codeKeyword: {
            color: theme.palette.themePrimary,
        },
        codeTag: {
            fontWeight: 600,
            color: theme.palette.themeDarkAlt,
        },
        codeString: {
            color: theme.semanticColors.bodyText,
        },
        startPreview: {
            flex: '1 1 0',
            minWidth: 0,
            padding: 8,
        },
        section: {
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
        },
        sectionHead: {
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
        },
        sectionTitle: {
            margin: 0,
            ...theme.fonts.large,
            lineHeight: '1.3',
            fontWeight: 600,
        },
        sectionLead: {
            ...theme.fonts.medium,
            color: theme.semanticColors.bodyText,
        },
        tile: {
            ...tile,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
        },
        tiles: {
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 20,
            '@media (max-width: 960px)': {
                gridTemplateColumns: 'minmax(0, 1fr)',
            },
        },
        tileWide: {
            gridColumn: '1 / -1',
        },
        tilePreview: {
            minHeight: 320,
            padding: 8,
            overflow: 'hidden',
            boxSizing: 'border-box',
            borderBottom: `1px solid ${theme.semanticColors.bodyDivider}`,
        },
        tilePreviewHalf: {
            height: 320,
            overflowY: 'auto',
        },
        sources: {
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 28,
            margin: 0,
            padding: '8px 24px',
            listStyle: 'none',
        },
        source: {
            display: 'flex',
            alignItems: 'center',
            gap: 14,
        },
        tileFooter: {
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '14px 20px',
            textDecoration: 'none',
            color: 'inherit',
            selectors: {
                ':hover': { background: theme.palette.neutralLighterAlt },
                ':focus-visible': { outline: `2px solid ${theme.palette.themePrimary}`, outlineOffset: -2 },
            },
        },
        iconSquare,
        tileText: {
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            minWidth: 0,
        },
        tileTitle: {
            ...theme.fonts.mediumPlus,
            fontWeight: 600,
        },
        tileLabel: {
            color: theme.semanticColors.bodyText,
        },
        tileAction: {
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontWeight: 600,
            whiteSpace: 'nowrap',
            color: theme.palette.themePrimary,
        },
        tileActionText: {
            '@media (max-width: 640px)': {
                display: 'none',
            },
        },
        ladder: {
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
            padding: 16,
            borderBottom: `1px solid ${theme.semanticColors.bodyDivider}`,
        },
        rung: {
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            boxSizing: 'border-box',
            minWidth: 'min(100%, 260px)',
            padding: '9px 14px',
            borderRadius: 8,
            textDecoration: 'none',
            fontWeight: 600,
            color: theme.palette.white,
            selectors: {
                ':hover': { filter: 'brightness(1.1)' },
                ...focusRing,
            },
        },
        rungCost: {
            marginLeft: 'auto',
            ...theme.fonts.small,
            opacity: 0.85,
        },
        portals: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 20,
        },
        card: {
            ...tile,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 12,
            padding: 24,
            textDecoration: 'none',
            color: 'inherit',
            boxShadow: theme.effects.elevation4,
            transition: 'box-shadow 150ms ease, transform 150ms ease',
            selectors: {
                ':hover': { boxShadow: theme.effects.elevation16, transform: 'translateY(-2px)' },
                ...focusRing,
            },
        },
        cardTitle: {
            ...theme.fonts.mediumPlus,
            fontWeight: 600,
        },
        cardCode: {
            padding: '4px 10px',
            borderRadius: theme.effects.roundedCorner4,
            fontFamily: MONOSPACE,
            fontSize: 13,
            background: theme.palette.neutralLighter,
        },
        apps: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))',
            gap: 20,
        },
        appIcon: {
            ...iconSquare,
            width: 32,
            height: 32,
            fontSize: 16,
            color: theme.palette.white,
            background: theme.palette.themePrimary,
        },
        appFeatures: {
            ...theme.fonts.small,
            color: theme.semanticColors.bodyText,
        },
        appAction: {
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            marginTop: 'auto',
            paddingTop: 4,
            fontWeight: 600,
            color: theme.palette.themePrimary,
        },
    })
}
