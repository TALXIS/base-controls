import { mergeStyleSets } from "@fluentui/react";

export const getLookupManyUiFilterButtonsStyles = () => mergeStyleSets({
    buttons: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: 5,
    },
});
