import { mergeStyleSets } from "@fluentui/react";

export const getSectionStyles = (hidden: boolean) => mergeStyleSets({
    section: {
        ...(hidden ? { display: 'none' } : {}),
    },
});
