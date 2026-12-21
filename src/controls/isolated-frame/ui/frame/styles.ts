import { mergeStyleSets } from "@fluentui/react";

export const getFrameStyles = (height?: string) => mergeStyleSets({
    frame: {
        display: 'block',
        width: '100%',
        height,
        //a percentage height resolves to nothing under a parent that only has a min-height
        flexGrow: 1,
        minHeight: 0,
        border: 0,
    },
});
