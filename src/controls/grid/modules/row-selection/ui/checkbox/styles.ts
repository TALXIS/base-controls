import { mergeStyleSets } from "@fluentui/react";

export const getRowSelectionUiCheckboxStyles = () => mergeStyleSets({
    container: {
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    //the whole cell takes the click
    checkbox: {
        width: '100%',
        height: '100%',
        selectors: {
            '.ms-Checkbox-label': {
                width: '100%',
                height: '100%',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
            },
            '.ms-Checkbox-checkbox': {
                marginRight: 0.5,
            },
        },
    },
});
