import { mergeStyleSets } from "@fluentui/react";

export const getFilterStyles = () => mergeStyleSets({
    root: {
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
        gap: 10,
    },
    value: {
        flexGrow: 1,
    },
});
