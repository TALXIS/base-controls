import { mergeStyleSets } from "@fluentui/react";

export const getCommandBarStyles = () => mergeStyleSets({
    //the cell only has room for the icon
    singleCommand: {
        selectors: {
            '.ms-Button-menuIcon': {
                display: 'none',
            },
        },
    },
});
