import { mergeStyleSets } from "@fluentui/react";
import { getTextColorForBackground, ITheme, mixColors } from "@theme";
import { getColorContrast, isLightColor } from "@theme/colors";

/** How tall a tag grows, however much room it is given. */
const MAX_HEIGHT = 20;
/** What stays clear above and below a tag, so it never sits against the edges of what holds it. */
const VERTICAL_PADDING = 2;
/** How much of the option's colour the fill holds; a dark surface needs more of it to show. */
const FILL_WEIGHTS = { light: 0.2, dark: 0.34 };
//WCAG AA
const MIN_TEXT_CONTRAST = 4.5;

const getTagColors = (theme: ITheme, color: string) => {
    const { bodyBackground, bodyText } = theme.semanticColors;
    const background = mixColors(color, bodyBackground, FILL_WEIGHTS[isLightColor(bodyBackground) ? 'light' : 'dark']);
    const isTextReadable = getColorContrast(bodyText, background) >= MIN_TEXT_CONTRAST;
    return { background, text: isTextReadable ? bodyText : getTextColorForBackground(background) };
};

export const getOptionTagStyles = (theme: ITheme, color: string) => {
    const tag = getTagColors(theme, color);
    return mergeStyleSets({
        optionTag: {
            display: 'flex',
            alignItems: 'center',
            alignSelf: 'center',
            boxSizing: 'border-box',
            //a holder with no set height leaves the cap unresolved, so the tag keeps its own
            height: MAX_HEIGHT,
            maxHeight: `calc(100% - ${VERTICAL_PADDING * 2}px)`,
            borderRadius: theme.effects.roundedCorner4,
            paddingLeft: 7,
            paddingRight: 7,
            overflow: 'hidden',
            flexGrow: 1,
            maxWidth: 'fit-content',
            fontSize: 12,
            fontWeight: 400,
            border: '1px solid transparent',
            backgroundColor: tag.background,
            color: tag.text,
        },
    });
};
