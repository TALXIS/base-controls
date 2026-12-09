import { mergeStyleSets } from "@fluentui/react";

export const getColumnListStyles = () => mergeStyleSets({
    editColumnsColumnList: {
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
    },
});
