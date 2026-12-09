import { mergeStyleSets } from "@fluentui/react";

export const getDatasetControlUiEditColumnsPanelStyles = () => mergeStyleSets({
    content: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
    },
    commands: {},
});
