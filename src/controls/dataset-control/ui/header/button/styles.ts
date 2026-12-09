import { mergeStyleSets } from "@fluentui/react";
import { HEADER_PART_HEIGHT } from "../layout";

export const getDatasetControlUiHeaderButtonStyles = () => mergeStyleSets({
    //keeps its label whole; the ribbon and the quick find give way first
    datasetControlHeaderButton: {
        display: 'inline-flex',
        flexShrink: 0,
        selectors: {
            '.ms-Button': {
                height: HEADER_PART_HEIGHT,
            },
        },
    },
});
