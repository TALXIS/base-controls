import { mergeStyleSets } from "@fluentui/react";

export const getColumnHeaderUiContainerStyles = () => mergeStyleSets({
    columnHeaderContainer: {
        width: '100%',
        height: 42,
        paddingLeft: 10,
        paddingRight: 10,
        overflow: 'hidden',
        selectors: {
            '.ms-Button-flexContainer': {
                gap: 5,
            },
        },
    },
});
