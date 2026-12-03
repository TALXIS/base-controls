import { ITheme, mergeStyleSets } from "@fluentui/react";

/** What the grid tells a click on a group's chevron apart by. */
export const GROUPING_TOGGLE_CLASS = 'talxis__baseControl__GroupingToggle';

export const getGroupingUiToggleStyles = (theme: ITheme) => mergeStyleSets({
    container: {
        display: 'flex',
        alignItems: 'center',
        height: '100%',
        //ahead of the value whatever order the column's alignment gives the two
        order: 0,
        //only the room the button needs
        flex: '0 0 auto',
    },
    button: {
        minWidth: 0,
        width: 28,
        height: '100%',
        padding: 0,
        selectors: {
            '.ms-Button-icon': {
                margin: 0,
                fontSize: 12,
                //the palette steps from a mid grey straight to the text colour
                color: theme.palette.neutralPrimaryAlt,
            },
            ':hover .ms-Button-icon': {
                color: theme.palette.neutralPrimary,
            },
            ':active .ms-Button-icon': {
                color: theme.palette.neutralDark,
            },
        },
    },
});
