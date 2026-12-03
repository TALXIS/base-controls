import { mergeStyleSets } from "@fluentui/react";
import { SELECTED_COMMAND_CLASS } from "@ui";
import { ITheme } from "@theme";
import { HEADER_PART_HEIGHT } from "../layout";

export const getDatasetControlUiPageSizeSwitcherStyles = (theme: ITheme) => mergeStyleSets({
    datasetControlPageSizeSwitcher: {
        height: HEADER_PART_HEIGHT,
    },
    menu: {
        selectors: {
            [`.${SELECTED_COMMAND_CLASS}`]: {
                backgroundColor: theme.semanticColors.buttonBackgroundHovered,
                fontWeight: 600,
            },
        },
    },
});
