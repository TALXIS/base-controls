import { FontWeights, ITheme, mergeStyleSets } from "@fluentui/react";

export const getFieldProgressStyles = (theme: ITheme) => mergeStyleSets({
    progress: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
    },
    bar: {
        flexGrow: 1,
        height: 6,
        borderRadius: 3,
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: theme.palette.neutralLighter,
        '::after': {
            content: '""',
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: 0,
            width: 'var(--progress-percent)',
            borderRadius: 3,
            backgroundColor: `var(--progress-color, ${theme.palette.themePrimary})`,
        },
    },
    text: {
        ...theme.fonts.small,
        flexShrink: 0,
        minWidth: 32,
        textAlign: 'right',
        fontWeight: FontWeights.semibold,
        color: theme.semanticColors.bodyText,
    },
});
