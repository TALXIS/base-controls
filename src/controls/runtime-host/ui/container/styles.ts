import { mergeStyleSets } from "@fluentui/react";

export const getContainerStyles = () => mergeStyleSets({
    //what the loading overlay covers
    runtime: {
        position: 'relative',
    },
});
