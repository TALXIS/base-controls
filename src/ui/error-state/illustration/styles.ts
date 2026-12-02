import { ITheme, mergeStyleSets } from "@fluentui/react";
import { COMPACT, SPACIOUS } from "../styles";

export const getErrorStateIllustrationStyles = (theme: ITheme) => mergeStyleSets({
    illustration: {
        flexShrink: 0,
        width: 72,
        height: 56,
        marginBottom: 16,
        selectors: {
            [COMPACT]: { width: 56, height: 44, marginBottom: 12 },
            [SPACIOUS]: { width: 96, height: 75, marginBottom: 20 },
        },
    },
    frame: {
        stroke: theme.palette.neutralSecondary,
    },
    lines: {
        stroke: theme.palette.neutralTertiaryAlt,
    },
    badge: {
        stroke: theme.semanticColors.errorIcon,
        fill: theme.semanticColors.bodyBackground,
    },
    cross: {
        stroke: theme.semanticColors.errorIcon,
    },
});
