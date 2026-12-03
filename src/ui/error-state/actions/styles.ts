import { mergeStyleSets } from "@fluentui/react";
import { COMPACT } from "../styles";

export const getErrorStateActionsStyles = () => mergeStyleSets({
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
