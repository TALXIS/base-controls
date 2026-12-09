import { mergeStyleSets } from "@fluentui/react";

export const getColumnsSelectorStyles = () => mergeStyleSets({
    selector: {},
    label: {},
    option: {
        display: 'flex',
        alignItems: 'center',
        padding: '8px 12px',
    },
});
