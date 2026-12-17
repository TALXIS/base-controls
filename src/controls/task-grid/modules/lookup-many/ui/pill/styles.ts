import { ITheme, mergeStyleSets } from "@fluentui/react";
import { getTintColors } from "@theme";

export const getPillStyles = (theme: ITheme, color: string) => mergeStyleSets({
    pill: {
        display: 'inline-flex',
        flexGrow: 0,
        height: 20,
        maxWidth: 200,
        minWidth: 0,
    },
    link: {
        minWidth: 0,
        overflow: 'hidden',
        color: 'inherit',
        '&:hover, &:active, &:focus, &:active:hover': { color: 'inherit' },
    },
    remove: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        width: 16,
        height: 16,
        marginRight: -2,
        borderRadius: theme.effects.roundedCorner2,
        cursor: 'pointer',
        color: 'inherit',
        ':hover': {
            backgroundColor: getTintColors(color, theme, 'strong').background,
        },
    },
    removeIcon: {
        fontSize: 10,
    },
});
