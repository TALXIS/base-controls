import { mergeStyleSets } from "@fluentui/react";

export const getHeaderEndStyles = () => mergeStyleSets({
    cardHeaderEnd: {
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        flexShrink: 0,
        marginLeft: 'auto',
    },
});
