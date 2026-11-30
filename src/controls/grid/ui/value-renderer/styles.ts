import { CSSProperties } from "react";
import { mergeStyleSets } from "@fluentui/react";
import { getJustifyContent, IAlignment } from "@core";

export const getCellUiValueRendererStyles = (columnAlignment: IAlignment, isMultiline: boolean) => {
    return mergeStyleSets({
        valueRendererUi: {
            //fills whatever it is put in
            flex: 1,
            //8 off the edge plus the pixel an editor control's border takes
            paddingLeft: 9,
            paddingRight: 9,
            display: 'flex',
            alignItems: isMultiline ? 'flex-start' : 'center',
            justifyContent: getJustifyContent(columnAlignment),
            gap: 5,
            minWidth: 0,
            overflow: 'hidden',
        },
        //an image icon has no size of its own
        affixIcon: {
            '& img': {
                width: 18,
            },
        },
    });
};

/** How a value that runs past one line is drawn: wrapped, and clamped to the lines that fit. */
export const getMultilineStyles = (lines: number): CSSProperties => {
    return {
        whiteSpace: 'normal',
        display: '-webkit-box',
        //@ts-ignore - vendor properties the typings do not carry
        '-webkit-box-orient': 'vertical',
        //@ts-ignore
        wordBreak: 'auto-phrase',
        '-webkit-line-clamp': `${lines}`,
        lineHeight: 'normal',
    };
};
