import { mergeStyleSets } from "@fluentui/react";
import { COMPACT } from "../error-state/styles";

export const getErrorActionsStyles = () => mergeStyleSets({
    errorStateActions: {
        marginTop: 24,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 8,
        selectors: {
            [COMPACT]: { marginTop: 16 },
        },
    },
});
