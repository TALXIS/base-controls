import { ITheme, mergeStyleSets } from "@fluentui/react";

export const getRequiredMarkerStyles = (theme: ITheme) => mergeStyleSets({
    requiredMarker: {
        color: theme.semanticColors.errorText,
    },
});
