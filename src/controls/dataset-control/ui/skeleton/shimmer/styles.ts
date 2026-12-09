import { ITheme, keyframes, mergeStyleSets } from '@fluentui/react';
import { FILLED_HEADER_INSET, HEADER_PART_HEIGHT } from "../layout";

//the same row and gap below as the header it stands in for
const HEADER_HEIGHT = HEADER_PART_HEIGHT;
const HEADER_GAP = 15;
const COLUMN_HEADER_HEIGHT = 42;
const ROW_HEIGHT = 42;
const FOOTER_HEIGHT = 44;
//where the page size switcher's text starts: a command bar button's padding and label margin
const FOOTER_INSET = 8;

export const getDatasetControlUiSkeletonStyles = (theme: ITheme, hasFixedHeight: boolean, fillsParent: boolean) => {
    const shimmerKeyframe = keyframes({
        '0%': { backgroundPosition: '-600px 0' },
        '100%': { backgroundPosition: '600px 0' },
    });

    const shimmerBase = {
        background: `linear-gradient(90deg, ${theme.semanticColors.disabledBackground} 25%, ${theme.palette.neutralLight} 50%, ${theme.semanticColors.disabledBackground} 75%)`,
        backgroundSize: '1200px 100%',
        animationName: shimmerKeyframe,
        animationDuration: '1.5s',
        animationTimingFunction: 'linear',
        animationIterationCount: 'infinite',
        borderRadius: 2,
    };

    return mergeStyleSets({
        datasetControlSkeleton: {
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: theme.semanticColors.bodyBackground,
        },
        header: {
            height: HEADER_HEIGHT,
            marginBottom: HEADER_GAP,
            padding: fillsParent ? `${FILLED_HEADER_INSET}px ${FILLED_HEADER_INSET}px 0` : undefined,
            boxSizing: 'content-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            flexShrink: 0,
        },
        headerLeft: {
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            minWidth: 0,
        },
        headerRight: {
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            minWidth: 0,
        },
        //shrinks down to the size of a compact part
        headerPill: {
            ...shimmerBase,
            height: 26,
            borderRadius: 2,
            minWidth: HEADER_PART_HEIGHT,
        },
        columnHeaderRow: {
            height: COLUMN_HEADER_HEIGHT,
            display: 'flex',
            alignItems: 'center',
            borderBottom: `1px solid ${theme.semanticColors.bodyDivider}`,
            flexShrink: 0,
        },
        columnCell: {
            display: 'flex',
            alignItems: 'center',
            padding: '0 8px',
            minWidth: 0,
        },
        shimmerLine: {
            ...shimmerBase,
            height: 11,
            borderRadius: 2,
        },
        checkboxShimmer: {
            ...shimmerBase,
            width: 16,
            height: 16,
            borderRadius: 2,
            flexShrink: 0,
        },
        //growing into the leftover space only works against a container that has a height of its own;
        //with none, the rows are what give the placeholder its height
        rows: hasFixedHeight ? {
            flexGrow: 1,
            overflow: 'auto',
            height: 0
        } : {
            height: 'auto'
        },
        row: {
            height: ROW_HEIGHT,
            display: 'flex',
            alignItems: 'center',
            borderBottom: `1px solid ${theme.semanticColors.bodyDivider}`,
        },
        footer: {
            height: FOOTER_HEIGHT,
            padding: `0 ${FOOTER_INSET}px`,
            display: 'flex',
            alignItems: 'center',
            borderTop: `1px solid ${theme.semanticColors.bodyDivider}`,
            flexShrink: 0,
        },
    });
};
