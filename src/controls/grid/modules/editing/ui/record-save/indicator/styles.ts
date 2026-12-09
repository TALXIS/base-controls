import { ITheme, mergeStyleSets } from "@fluentui/react";

export const getSaveIndicatorStyles = (theme: ITheme) => {
    return mergeStyleSets({
        root: {
            height: '100%',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        },
        status: {
            '[data-icon-name="SkypeCircleCheck"]': {
                color: theme.semanticColors.successIcon,
            },
            '[data-icon-name="StatusErrorFull"]': {
                color: theme.semanticColors.errorIcon,
            },
        },
    })
}
