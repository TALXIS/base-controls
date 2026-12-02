import { AnimationStyles, ITheme, mergeStyleSets } from "@fluentui/react";

export const COMPACT = '@container (max-width: 359px)';
export const SPACIOUS = '@container (min-width: 720px)';

export const getErrorStateStyles = (theme: ITheme) => mergeStyleSets({
    errorState: {
        containerType: 'inline-size',
        boxSizing: 'border-box',
        width: '100%',
        height: '100%',
        display: 'flex',
    },
    body: [AnimationStyles.fadeIn200, AnimationStyles.slideUpIn10, {
        boxSizing: 'border-box',
        margin: 'auto',
        maxWidth: 440,
        padding: 32,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        selectors: {
            [COMPACT]: { padding: 20 },
            [SPACIOUS]: { maxWidth: 520, padding: 56 },
        },
    }],
    heading: {
        margin: 0,
        ...theme.fonts.large,
        lineHeight: '24px',
        fontWeight: 600,
        color: theme.semanticColors.bodyText,
        selectors: {
            [COMPACT]: { ...theme.fonts.mediumPlus, lineHeight: '22px', fontWeight: 600 },
            [SPACIOUS]: { ...theme.fonts.xLarge, lineHeight: '28px', fontWeight: 600 },
        },
    },
    message: {
        margin: '6px 0 0',
        maxWidth: 360,
        ...theme.fonts.medium,
        lineHeight: '20px',
        color: theme.semanticColors.bodySubtext,
        overflowWrap: 'anywhere',
        display: '-webkit-box',
        WebkitBoxOrient: 'vertical',
        WebkitLineClamp: 4,
        overflow: 'hidden',
    },
    buttons: {
        marginTop: 24,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 8,
        selectors: {
            [COMPACT]: { marginTop: 16 },
        },
    },
});
