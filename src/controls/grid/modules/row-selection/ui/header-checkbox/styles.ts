import { mergeStyleSets } from "@fluentui/react";

export const getRowSelectionUiHeaderCheckboxStyles = () => mergeStyleSets({
    container: {
        flexGrow: 1,
        display: 'flex',
        justifyContent: 'center',
        height: '100%',
        alignItems: 'center',
    },
    checkbox: {
        selectors: {
            '.ms-Checkbox-checkbox': {
                marginRight: 0.5,
            },
        },
    },
});
