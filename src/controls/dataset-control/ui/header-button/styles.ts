import { mergeStyleSets } from "@fluentui/react";
import { HEADER_PART_HEIGHT } from "../layout";

export const getDatasetControlUiHeaderButtonStyles = () => mergeStyleSets({
    //keeps its label whole; the ribbon and the quick find give way first
    tooltipHost: {
        display: 'inline-flex',
        flexShrink: 0,
    },
    button: {
        height: HEADER_PART_HEIGHT,
    },
});
