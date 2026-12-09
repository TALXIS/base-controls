import { mergeStyleSets } from "@fluentui/react";

export const getColumnsPanelStyles = () => mergeStyleSets({
    content: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
    },
    commands: {},
});
