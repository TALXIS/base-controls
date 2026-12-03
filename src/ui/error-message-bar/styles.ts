import { mergeStyleSets } from "@fluentui/react";

export const getErrorMessageBarStyles = () => mergeStyleSets({
    errorMessageBar: {
        selectors: {
            '.ms-MessageBar-content': { alignItems: 'center' },
            '.ms-MessageBar-actions': { margin: 0 },
        },
    },
    title: {
        fontWeight: 600,
    },
    commands: {
        selectors: {
            '.ms-CommandBar': {
                padding: 0,
                //the height of a single-line message bar
                height: 32,
            },
        },
    },
});
