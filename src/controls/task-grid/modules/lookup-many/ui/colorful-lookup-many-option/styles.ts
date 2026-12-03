import { mergeStyleSets } from "@fluentui/react";

export const getLookupManyUiColorfulOptionStyles = (color: string) => mergeStyleSets({
    option: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        '::before': {
            content: '""',
            width: 12,
            height: 12,
            flexShrink: 0,
            borderRadius: '50%',
            backgroundColor: color,
        },
    },
});
