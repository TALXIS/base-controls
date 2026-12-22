import { ITheme, mergeStyleSets } from '@fluentui/react'

export const getChatAppsStyles = (theme: ITheme) => mergeStyleSets({
    root: {
        alignSelf: 'stretch',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        minWidth: 0,
    },
    request: {
        alignSelf: 'flex-end',
        display: 'flex',
        alignItems: 'baseline',
        gap: 8,
        maxWidth: 560,
        padding: '10px 16px',
        borderRadius: '14px 14px 2px 14px',
        color: theme.palette.neutralPrimary,
        background: theme.palette.themeLighter,
    },
})
