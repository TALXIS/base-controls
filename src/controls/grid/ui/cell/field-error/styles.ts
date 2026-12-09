import { ITheme, mergeStyleSets } from "@fluentui/react";
import { IAlignment } from "@core";

/** The class the outline of an invalid cell carries. */
export const FIELD_ERROR_OUTLINE_CLASS = 'talxis__baseControl__GridCellFieldErrorOutline';

/** How wide the outline of an invalid cell is drawn, set by the cell it is in. */
export const FIELD_ERROR_OUTLINE_WIDTH_VARIABLE = '--talxis-grid-cell-error-outline-width';

export const getCellUiFieldErrorStyles = (theme: ITheme, alignment: IAlignment) => mergeStyleSets({
    outline: {
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        boxShadow: `inset 0 0 0 var(${FIELD_ERROR_OUTLINE_WIDTH_VARIABLE}, 0) ${theme.semanticColors.errorText}`,
        zIndex: 2
    },
    fieldErrorRoot: {
        display: 'flex',
        alignItems: 'center',
        paddingLeft: 5,
        paddingRight: 5,
        //the far edge from the value, past the commands
        order: alignment === 'right' ? 0 : 3,
        selectors: {
            '[data-icon-name]': {
                color: theme.semanticColors.errorText,
                fontSize: theme.fonts.small.fontSize,
                cursor: 'default',
            },
        },
    },
});
