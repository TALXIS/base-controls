import { ITheme, mergeStyleSets } from "@fluentui/react";
import { COMPACT, SPACIOUS } from "../error-state/styles";

export const getStateIllustrationStyles = (theme: ITheme) => mergeStyleSets({
    illustration: {
        flexShrink: 0,
        fontSize: 48,
        lineHeight: '1',
        marginBottom: 16,
        color: theme.palette.neutralSecondary,
        selectors: {
            [COMPACT]: { fontSize: 36, marginBottom: 12 },
            [SPACIOUS]: { fontSize: 64, marginBottom: 20 },
        },
    },
});
