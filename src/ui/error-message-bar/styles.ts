import { mergeStyleSets } from "@fluentui/react";

export const getErrorMessageBarStyles = () => mergeStyleSets({
    errorMessageBar: {},
    title: {
        flex: '1 1 200px',
        //centres the first line on the error icon
        padding: '6px 12px 6px 0',
        lineHeight: 20,
        display: '-webkit-box',
        WebkitBoxOrient: 'vertical',
        WebkitLineClamp: '4',
        overflow: 'hidden',
        overflowWrap: 'anywhere',
        fontWeight: 600,
    },
    commands: {
        flex: '0 0 auto',
        marginLeft: 'auto',
    },
});
