import { mergeStyleSets } from "@fluentui/react";
import { ITheme } from "@theme";
import { HEADER_PART_HEIGHT } from "../layout";

//the width of the footer below which only previous, the field and next stay
const NARROW = '@container (max-width: 559px)';

export const getDatasetControlUiPaginationStyles = (theme: ITheme, align: 'start' | 'end') => mergeStyleSets({
    //its first and last buttons line up with the footer's edges
    datasetControlPagination: {
        flex: '1 1 auto',
        minWidth: 0,
        height: HEADER_PART_HEIGHT,
        display: 'flex',
        alignItems: 'center',
        justifyContent: align === 'end' ? 'flex-end' : 'flex-start',
    },
    button: {
        height: HEADER_PART_HEIGHT,
        minWidth: 40,
        backgroundColor: 'transparent',
    },
    edgeButton: {
        selectors: {
            [NARROW]: { display: 'none' },
        },
    },
    pageNumber: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        height: '100%',
        paddingLeft: 4,
        paddingRight: 4,
        color: theme.semanticColors.bodyText,
        whiteSpace: 'nowrap',
    },
    pageText: {
        selectors: {
            [NARROW]: { display: 'none' },
        },
    },
    pageCount: {
        fontVariantNumeric: 'tabular-nums',
    },
});
