import { mergeStyleSets } from "@fluentui/react";

export const getEmptyStateStyles = () => mergeStyleSets({
    emptyStateOverlay: {
        position: 'relative',
        top: 18,
    },
});
