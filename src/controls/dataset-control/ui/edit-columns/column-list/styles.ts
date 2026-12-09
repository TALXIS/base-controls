import { mergeStyleSets } from "@fluentui/react";

export const getDatasetControlUiEditColumnsColumnListStyles = () => mergeStyleSets({
    editColumnsColumnList: {
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
    },
});
