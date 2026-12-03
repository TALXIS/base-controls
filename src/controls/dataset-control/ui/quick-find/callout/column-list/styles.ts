import { mergeStyleSets } from "@fluentui/react";

export const getDatasetControlUiQuickFindColumnListStyles = () => mergeStyleSets({
    datasetControlQuickFindColumnList: {
        display: 'flex',
        flexDirection: 'column',
    },
    description: {
        marginBottom: 4,
        selectors: {
            strong: {
                fontWeight: 600,
            },
        },
    },
    column: {
        fontWeight: 600,
    },
});
