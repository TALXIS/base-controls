import { ITheme, mergeStyleSets } from "@fluentui/react";

const FLEX_STYLES = {
    display: 'flex',
    flexDirection: 'column' as const,
    flexGrow: 1,
};

export const getFormUiPivotStyles = (theme: ITheme) => {
    return mergeStyleSets({
        pivot: {
            height: 48,
        },
        pivotContainer: {
            ...FLEX_STYLES,
        },
        content: {
            ...FLEX_STYLES,
        },
    });
};
