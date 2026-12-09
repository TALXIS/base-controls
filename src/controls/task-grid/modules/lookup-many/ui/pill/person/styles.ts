import { mergeStyleSets } from "@fluentui/react";

export const getPillPersonStyles = () => mergeStyleSets({
    pill: {
        '&&': { height: 24, padding: 0, boxShadow: 'none', backgroundColor: 'transparent', borderRadius: 12 },
    },
    persona: {
        margin: 0,
    },
});
