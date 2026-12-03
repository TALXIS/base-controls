import { mergeStyleSets } from "@fluentui/react";

export const getUserQueriesUiManageViewsPanelStyles = () => mergeStyleSets({
    //the views' grid runs to the panel's edges
    userQueriesManageViewsPanel: {
        selectors: {
            '.ms-Panel-content > div': {
                padding: 0,
            },
        },
    },
});
