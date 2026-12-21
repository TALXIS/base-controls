import { mergeStyleSets } from "@fluentui/react";

export const getCalloutHeaderStyles = () => mergeStyleSets({
    header: {
        display: 'flex',
    },
    title: {
        fontWeight: 600,
        flexGrow: 1,
    },
    closeButton: {
        'i': {
            fontSize: 12,
        },
    },
});
