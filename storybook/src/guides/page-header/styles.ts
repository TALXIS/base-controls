import { ITheme, mergeStyleSets } from '@fluentui/react'

export const getPageHeaderStyles = (theme: ITheme) => mergeStyleSets({
    root: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 8,
        padding: '16px 20px',
        borderRadius: 12,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        background: theme.palette.neutralLighterAlt,
        color: theme.semanticColors.bodyText,
        '@media (max-width: 640px)': {
            padding: 16,
        },
    },
    heading: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        minWidth: 0,
    },
    badge: {
        flex: '0 0 auto',
        width: 28,
        height: 28,
        borderRadius: 6,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 14,
        color: theme.palette.white,
        background: theme.palette.themePrimary,
    },
    title: {
        margin: 0,
        ...theme.fonts.xLarge,
        lineHeight: '1.3',
        fontWeight: 600,
    },
    lead: {
        ...theme.fonts.medium,
        lineHeight: 20,
        fontWeight: 400,
        maxWidth: 820,
        color: theme.semanticColors.bodyText,
        'code': {
            fontFamily: 'Consolas, Menlo, monospace',
            fontSize: 13,
            padding: '0 4px',
            borderRadius: 3,
            background: theme.palette.neutralLighter,
        },
    },
    extra: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-end',
        gap: 12,
        marginTop: 4,
        alignSelf: 'stretch',
    },
})
