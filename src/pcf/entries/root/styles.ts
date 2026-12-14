import { mergeStyleSets } from '@fluentui/react';

export const getPcfReactEntryStyles = (height?: string) => mergeStyleSets({
    container: {
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
    },
    //a percentage height resolves to nothing under a parent that only has a min-height
    fill: {
        flexGrow: 1,
    },
    fixedHeight: {
        height,
    },
    frameRoot: {
        height: '100%',
    },
});

export const getPcfAppStyles = () => mergeStyleSets({
    pcfApp: {},
});
