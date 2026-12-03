import { mergeStyleSets } from "@fluentui/react";

export const getDatasetControlUiQuickFindCalloutStyles = () => mergeStyleSets({
    datasetControlQuickFindCallout: {
        selectors: {
            '.ms-Callout-main': {
                maxWidth: 250,
                padding: 8,
            },
        },
    },
});
