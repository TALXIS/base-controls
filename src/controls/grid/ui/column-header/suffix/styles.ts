import { mergeStyleSets } from "@fluentui/react";

export const getHeaderSuffixStyles = () => mergeStyleSets({
    suffixContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: 5
    },
});
