import { mergeStyleSets } from '@fluentui/react';

export const getPcfReactEntryStyles = (height?: string) => mergeStyleSets({
    container: {
        height,
        ...(height === '100%' && {
            display: 'flex',
            flexDirection: 'column',
            flexGrow: 1,
        }),
    },
    frameRoot: {
        height: '100%',
    },
});
