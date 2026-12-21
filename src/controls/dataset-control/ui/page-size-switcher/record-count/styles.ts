import { mergeStyleSets } from "@fluentui/react";
import { ITheme } from "@theme";

export const getRecordCountStyles = (theme: ITheme) => mergeStyleSets({
    datasetControlRecordCount: {
        paddingLeft: 8,
        paddingRight: 8,
        color: theme.semanticColors.bodyText,
        fontVariantNumeric: 'tabular-nums',
        whiteSpace: 'nowrap',
    },
});
