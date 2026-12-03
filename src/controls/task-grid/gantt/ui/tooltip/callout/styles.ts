import { ITheme, mergeStyleSets } from "@fluentui/react";

export const getTooltipUiCalloutStyles = (theme: ITheme) => mergeStyleSets({
    callout: {
        //Fluent's entrance animation ends on pointer-events: auto
        pointerEvents: 'none !important',
        borderRadius: theme.effects.roundedCorner6,
        boxShadow: theme.effects.elevation16,
        '.ms-Callout-main': {
            borderRadius: theme.effects.roundedCorner6,
        },
    },
    container: {
        width: 280,
    },
});
