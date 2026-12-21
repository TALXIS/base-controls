import { mergeStyleSets } from "@fluentui/react";

export const getRowErrorStyles = () => mergeStyleSets({
    messageBarRoot: {
        height: '100%',
        justifyContent: 'center',
    },
});
