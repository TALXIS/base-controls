import { mergeStyleSets } from "@fluentui/react";
import { ITheme } from "@theme";

export const getRecordSaveUiErrorCalloutErrorStyles = (theme: ITheme) => mergeStyleSets({
    error: {
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        paddingTop: 8,
        paddingBottom: 8,
        //a rule between errors reads as a list
        ':not(:first-child)': {
            borderTop: `1px solid ${theme.semanticColors.bodyDivider}`,
        },
        ':first-child': {
            paddingTop: 0,
        },
        ':last-child': {
            paddingBottom: 0,
        },
    },
    fieldName: {
        fontWeight: 600,
    },
    message: {
        color: theme.semanticColors.bodyText,
    },
});
