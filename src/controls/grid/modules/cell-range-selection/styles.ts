import { IStyle } from "@fluentui/react";

/** Set on the grid's root while the key that swaps copying and counting up is held. */
export const FILL_MODIFIER_ATTRIBUTE = 'data-fill-modifier';

export const getCellRangeSelectionStyles = (): IStyle => ({
    //AG Grid marks the page, not the grid, while the handle is dragged
    '.ag-dragging-fill-handle &, .ag-dragging-fill-handle & *': {
        cursor: 'crosshair',
    },
    [`&[${FILL_MODIFIER_ATTRIBUTE}] .ag-fill-handle`]: {
        cursor: 'copy',
    },
    [`.ag-dragging-fill-handle &[${FILL_MODIFIER_ATTRIBUTE}], .ag-dragging-fill-handle &[${FILL_MODIFIER_ATTRIBUTE}] *`]: {
        cursor: 'copy',
    },
});
