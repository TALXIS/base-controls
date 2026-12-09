import { ITheme, mergeStyleSets } from "@fluentui/react";
import type { CellRequiredLevel } from "../components";

export const getCellLabelStyles = (theme: ITheme, requiredLevel: CellRequiredLevel, isTop: boolean) => mergeStyleSets({
    label: {
        display: 'flex',
        gap: 5,
        flexShrink: 0,
    },
    text: {
        overflow: 'hidden',
        padding: 0,
        textOverflow: 'ellipsis',
        overflowWrap: 'anywhere',
        display: '-webkit-box',
        '-webkit-box-orient': 'vertical',
        '-webkit-line-clamp': '3',
        flexGrow: isTop ? 0 : 1,
    },
    requiredMark: requiredLevel === 'recommended'
        ? { fontSize: 6, position: 'relative', top: -2, color: theme.palette.blueMid }
        : { fontSize: 12, color: theme.semanticColors.errorIcon },
    lock: {
        fontSize: 12,
        flexShrink: 0,
        marginLeft: 'auto',
        position: 'relative',
        top: 1,
    },
});
