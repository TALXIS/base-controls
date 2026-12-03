import { mergeStyleSets } from "@fluentui/react";
import { SELECTED_COMMAND_CLASS } from "@ui";
import { HEADER_PART_HEIGHT } from "../layout";
import { getTintColors, ITheme } from "@theme";

const MIN_LABEL_WIDTH = 80;
const GROUP_MAX_HEIGHT = 216;

export const getDatasetControlUiViewSwitcherStyles = (theme: ITheme) => {
    const tag = getTintColors(theme.palette.neutralSecondary, theme);
    return mergeStyleSets({
        //shares the free space with a ribbon, up to its name and down to the label's minimum
        viewSwitcher: {
            height: HEADER_PART_HEIGHT,
            flex: '1 1 0',
            //Fluent's own minimum would let it shrink past the label's
            minWidth: 'auto',
            maxWidth: 'max-content',
            selectors: {
                //the fixed minimum is what the view switcher gives way down to, before the header wraps
                '.ms-Button-textContainer': {
                    display: 'grid',
                    gridTemplateColumns: `minmax(${MIN_LABEL_WIDTH}px, max-content)`,
                },
                '.ms-Button-label': {
                    fontWeight: 600,
                    display: 'block',
                    minWidth: 0,
                    maxWidth: 240,
                    //Fluent's 100% line height is shorter than the glyphs, which the overflow would clip
                    lineHeight: 'normal',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                },
                '.ms-Button-menuIcon': {
                    transition: 'transform 0.2s',
                },
                '&.is-expanded .ms-Button-menuIcon': {
                    transform: 'rotate(180deg)',
                },
            },
        },
        menu: {
            selectors: {
                '.ms-ContextualMenu-list .ms-ContextualMenu-list': {
                    maxHeight: GROUP_MAX_HEIGHT,
                    overflowY: 'auto',
                    scrollbarWidth: 'thin',
                },
                '.ms-ContextualMenu-itemText:has(+ .ms-ContextualMenu-secondaryText)': {
                    marginRight: 16,
                },
                //a view's secondary text, such as Default, drawn as an option set tag
                '.ms-ContextualMenu-secondaryText': {
                    flexShrink: 0,
                    marginLeft: 'auto',
                    padding: '0 7px',
                    lineHeight: 20,
                    fontSize: 12,
                    borderRadius: theme.effects.roundedCorner4,
                    backgroundColor: tag.background,
                    color: tag.text,
                },
                [`.${SELECTED_COMMAND_CLASS}`]: {
                    backgroundColor: theme.semanticColors.buttonBackgroundPressed,
                },
                [`.${SELECTED_COMMAND_CLASS} .ms-ContextualMenu-itemText`]: {
                    fontWeight: 600,
                },
            },
        },
    });
};
