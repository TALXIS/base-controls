import { mergeStyleSets } from "@fluentui/react";
import { ITheme } from "@theme";

export const getRecordSaveUiErrorCalloutHeaderStyles = (theme: ITheme) => mergeStyleSets({
    header: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
    },
    icon: {
        fontSize: 16,
        color: theme.semanticColors.errorText,
    },
    title: {
        fontWeight: 600,
    },
});
