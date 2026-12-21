import { mergeStyleSets } from '@fluentui/react';

export const getPcfReactEntryStyles = (height?: string) => mergeStyleSets({
    container: {
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
        height,
        minHeight: 0,
        maxHeight: height,
    },
    frameRoot: {
        height: '100%',
    },
});
