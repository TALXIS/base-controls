import { mergeStyleSets } from "@fluentui/react";
import { ITheme } from "@theme";
import { HEADER_PART_HEIGHT } from "../layout";

export const getDatasetControlUiPageSizeSwitcherStyles = (theme: ITheme) => mergeStyleSets({
    datasetControlPageSizeSwitcher: {
        height: HEADER_PART_HEIGHT,
    },
    pageSize: {
        '.is-checked': {
            backgroundColor: theme.semanticColors.buttonBackgroundHovered,
            fontWeight: 600,
        },
    },
});
