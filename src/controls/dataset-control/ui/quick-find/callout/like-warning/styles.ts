import { mergeStyleSets } from "@fluentui/react";

export const getDatasetControlUiQuickFindLikeWarningStyles = () => mergeStyleSets({
    likeWarning: {
        display: 'flex',
        alignItems: 'baseline',
        gap: 4,
    },
    icon: {
        position: 'relative',
        top: 1,
    },
    text: {},
});
