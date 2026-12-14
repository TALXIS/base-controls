import { mergeStyleSets } from "@fluentui/react";

export const getMessageBarStyles = () => mergeStyleSets({
    content: { alignItems: 'flex-start' },
    text: { flex: '1 1 auto', minWidth: 0, marginTop: 0, marginRight: 0, marginBottom: 0 },
    innerText: { display: 'block', width: '100%', whiteSpace: 'normal', overflow: 'visible' },
    line: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
    },
});
