import { mergeStyleSets } from "@fluentui/react";

export const getHeaderContainerStyles = () => mergeStyleSets({
    columnHeaderContainer: {
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },
});
