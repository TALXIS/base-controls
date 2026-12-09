import { ITheme, mergeStyleSets } from "@fluentui/react";
import { DESTRUCTIVE_COMMAND_CLASS } from "@ui";

//as tall as a text field
export const RIBBON_HEIGHT = 32;

//Fluent's icon font size in a command bar
const ICON_SIZE = 16;

export const getRibbonUiCommandBarStyles = (theme: ITheme) => mergeStyleSets({
    ribbon: {
        '& .ms-CommandBar': {
            height: RIBBON_HEIGHT,
        },
        [`& .${DESTRUCTIVE_COMMAND_CLASS}, & .${DESTRUCTIVE_COMMAND_CLASS} .ms-Button-icon`]: {
            color: theme.semanticColors.errorText,
        },
        //the overflow menu renders in a layer outside the ribbon
        [`:global(.ms-ContextualMenu-link.${DESTRUCTIVE_COMMAND_CLASS}), :global(.ms-ContextualMenu-link.${DESTRUCTIVE_COMMAND_CLASS} .ms-ContextualMenu-icon)`]: {
            color: theme.semanticColors.errorText,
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
