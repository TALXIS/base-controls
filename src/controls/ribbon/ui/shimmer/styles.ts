import { mergeStyleSets } from "@fluentui/react";
import { RIBBON_HEIGHT } from "../command-bar/styles";

export const getShimmerStyles = (align: 'start' | 'end') => mergeStyleSets({
    ribbonShimmer: {
        height: RIBBON_HEIGHT,
        display: 'flex',
        alignItems: 'center',
        justifyContent: align === 'end' ? 'flex-end' : 'flex-start',
        selectors: {
            //as slim as the skeleton's header pills
            '.ms-Shimmer-shimmerWrapper': {
                height: 26,
                maxWidth: '100%',
            },
        },
    },
});
