import { mergeStyleSets } from "@fluentui/react";
import type { MarkerChipDirection } from "./MarkerUiScale";

export const getMarkerUiScaleStyles = (direction: MarkerChipDirection) => mergeStyleSets({
    scale: {
        position: 'absolute',
        top: 0,
        left: direction === 'right' ? 0 : undefined,
        right: direction === 'left' ? 0 : undefined,
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'flex-end',
        pointerEvents: 'none',
    },
});
