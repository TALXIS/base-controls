import { ITheme, mergeStyleSets } from '@fluentui/react'

export const getPageHeaderStyles = (theme: ITheme) => mergeStyleSets({
    root: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 16,
        color: theme.semanticColors.bodyText,
    },
    title: {
        margin: 0,
        ...theme.fonts.xxLarge,
        lineHeight: '1.25',
        fontWeight: 600,
        '@media (max-width: 640px)': {
            ...theme.fonts.xLarge,
        },
    },
    lead: {
        ...theme.fonts.large,
        fontWeight: 400,
        lineHeight: '1.55',
        color: theme.semanticColors.bodyText,
        'code': {
            fontFamily: 'Consolas, Menlo, monospace',
            fontSize: 15,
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
