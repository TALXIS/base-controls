import { ITheme, mergeStyleSets } from "@fluentui/react";
import type { FormSaveState } from "./CommandBar";

export const getCommandBarStyles = (theme: ITheme, saveState: FormSaveState) => {
    return mergeStyleSets({
        ribbon: {
            selectors: {
                '.ms-CommandBar': {
                    padding: 0,
                },
                '.ms-CommandBar-primaryCommand .ms-Button-icon': saveState === 'saved' ? {
                    color: `${theme.palette.greenDark} !important`,
                } : {},
                '.ms-CommandBar-secondaryCommand .ms-Button-label': {
                    fontWeight: 600,
                    color: theme.semanticColors.inputText,
                },
                '.ms-CommandBar-secondaryCommand .ms-Button-icon': {
                    color: `${theme.palette.yellowDark} !important`,
                },
            },
        },
    });
};
