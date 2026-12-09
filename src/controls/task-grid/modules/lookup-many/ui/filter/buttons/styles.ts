import { mergeStyleSets } from "@fluentui/react";

export const getFilterButtonsStyles = () => mergeStyleSets({
    buttons: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: 5,
    },
});
