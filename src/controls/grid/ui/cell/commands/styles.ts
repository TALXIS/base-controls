import { ITheme, mergeStyleSets } from "@fluentui/react";
import { IAlignment } from "@core";
import { DESTRUCTIVE_COMMAND_CLASS } from "@ui";

/** What the grid tells a click on a cell's commands apart by. */
export const CELL_COMMANDS_CLASS = 'talxis__baseControl__GridCellCommands';

//what a bar is down to once everything it holds is in the menu: the button that opens it
const OVERFLOW_BUTTON_WIDTH = 40;

//Fluent's icon font size in a command bar
const ICON_SIZE = 16;

export const getCellUiCommandsStyles = (alignment: IAlignment, theme: ITheme) => mergeStyleSets({
    commandsRoot: {
        //after the value, or before it where the column reads from the right
        order: alignment === 'right' ? 1 : 2,
        //near enough all the width the value leaves
        flex: '1000 1 0',
        minWidth: OVERFLOW_BUTTON_WIDTH,
    },
    //`CommandBar` hands its native props to the `ResizeGroup` root
    commandBar: {
        width: '100%',
        minWidth: 0,
        selectors: {
            //the bar brings no inset of its own
            '.ms-CommandBar': {
                padding: 0,
            },
            '.ms-CommandBar-primaryCommand': {
                justifyContent: alignment === 'right' ? 'flex-start' : 'flex-end',
            },
            [`.${DESTRUCTIVE_COMMAND_CLASS} .ms-Button-icon, .${DESTRUCTIVE_COMMAND_CLASS}:hover .ms-Button-icon, .${DESTRUCTIVE_COMMAND_CLASS}:active .ms-Button-icon`]: {
                color: theme.semanticColors.errorIcon,
            },
            //the overflow menu renders in a layer outside the bar
            [`:global(.ms-ContextualMenu-link.${DESTRUCTIVE_COMMAND_CLASS}), :global(.ms-ContextualMenu-link.${DESTRUCTIVE_COMMAND_CLASS} .ms-ContextualMenu-icon)`]: {
                color: theme.semanticColors.errorText,
            },
        },
    },
    imageIcon: {
        width: ICON_SIZE,
        height: ICON_SIZE,
        '& img': {
            width: ICON_SIZE,
            height: ICON_SIZE,
            objectFit: 'contain',
        },
    },
});
