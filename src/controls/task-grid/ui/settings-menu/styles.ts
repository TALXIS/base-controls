import { mergeStyleSets } from "@fluentui/react";

export const getTaskGridUiSettingsMenuStyles = () => mergeStyleSets({
    settingsMenu: {
        display: 'inline-flex',
        flexShrink: 0,
        //as tall as the header's other parts
        '.ms-Button': {
            height: 32,
        },
    },
});
