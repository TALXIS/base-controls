import { mergeStyleSets } from "@fluentui/react";

export const getHeaderLabelStyles = () => mergeStyleSets({
    label: {
        fontWeight: 600,
        textOverflow: 'ellipsis',
        overflow: 'hidden',
    },
});
