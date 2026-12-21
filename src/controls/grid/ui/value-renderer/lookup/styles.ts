import { mergeStyleSets } from "@fluentui/react";

export const getRendererLookupStyles = () => mergeStyleSets({
    lookupRoot: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 5,
        minWidth: 0,
        overflow: 'hidden',
    },
});
