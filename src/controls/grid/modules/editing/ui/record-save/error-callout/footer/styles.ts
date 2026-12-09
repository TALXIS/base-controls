import { mergeStyleSets } from "@fluentui/react";

export const getCalloutFooterStyles = () => mergeStyleSets({
    footer: {
        display: 'flex',
        justifyContent: 'flex-end',
    },
});
