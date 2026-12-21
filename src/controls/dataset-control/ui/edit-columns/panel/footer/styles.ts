import { mergeStyleSets } from "@fluentui/react";

export const getPanelFooterStyles = () => mergeStyleSets({
    footer: {
        display: 'flex',
        gap: 10,
    },
});
