import { mergeStyleSets } from "@fluentui/react";

export const getTabStyles = (hidden: boolean) => {
    return mergeStyleSets({
        tab: {
            gap: 12,
            flexGrow: 1,
            overflow: 'auto',
            gridAutoRows: 'min-content',
            padding: 2,
            paddingTop: 12,
            ...(hidden ? { display: 'none !important' } : {}),
        }
    });
};
