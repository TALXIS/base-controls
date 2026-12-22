import { ITheme, mergeStyleSets } from '@fluentui/react'

export const getFormBuilderPageStyles = (theme: ITheme) => mergeStyleSets({
    root: {
        maxWidth: 1600,
        margin: '0 auto',
        padding: '24px 24px 48px',
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        color: theme.semanticColors.bodyText,
        '@media (max-width: 640px)': {
            padding: '16px 12px 32px',
        },
    },
    bar: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '8px 24px',
        minHeight: 40,
        marginTop: 8,
    },
    hint: {
        flex: '1 1 320px',
        ...theme.fonts.medium,
        color: theme.semanticColors.bodyText,
    },
    commands: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 8,
    },
    content: {
        marginTop: 16,
    },
    //the grid and the editors take the height they are given
    fixedHeight: {
        height: 600,
    },
})
