import { mergeStyleSets } from "@fluentui/react";

export const getRendererFileStyles = () => mergeStyleSets({
    fileRoot: {
        display: 'flex',
        alignItems: 'center',
        gap: 5,
        minWidth: 0,
        overflow: 'hidden',
    },
    icon: {
        //never squashed or grown by the name
        flex: '0 0 auto',
        fontSize: 16,
    },
    //a fixed box, so every image is the same size whatever its own
    thumbnail: {
        flex: '0 0 auto',
        width: 20,
        height: 20,
    },
    name: {
        minWidth: 0,
        fontSize: 'inherit',
        fontWeight: 'inherit',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
    },
});
