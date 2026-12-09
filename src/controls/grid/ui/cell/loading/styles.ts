import { mergeStyleSets } from "@fluentui/react";

export const getCellLoadingStyles = () => mergeStyleSets({
    shimmerRoot: {
        width: '100%',
        paddingLeft: 10,
        paddingRight: 10,
        selectors: {
            '.ms-Shimmer-shimmerWrapper': {
                height: 8,
            },
        },
    },
});
