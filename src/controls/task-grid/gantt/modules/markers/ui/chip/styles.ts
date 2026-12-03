import { FontWeights, ITheme, mergeStyleSets } from "@fluentui/react";
import { getTintColors } from "@theme";

export const getMarkerUiChipStyles = (theme: ITheme, color: string) => {
    const tint = getTintColors(color, theme, 'solid');
    return mergeStyleSets({
        chip: {
            display: 'inline-block',
            pointerEvents: 'auto',
            //the tooltip's layer leaves a span of its own after it
            '& > span:first-child': {
                display: 'block',
                padding: '2px 8px',
                fontSize: theme.fonts.small.fontSize,
                lineHeight: '16px',
                fontWeight: FontWeights.semibold,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                boxSizing: 'border-box',
                borderRadius: theme.effects.roundedCorner2,
                color: tint.text,
                backgroundColor: tint.background,
            },
        },
    });
};
