import { mergeStyleSets } from "@fluentui/react"

/** How far the list of errors grows before it scrolls. */
const MAX_LIST_HEIGHT = 220;

export const getRecordSaveUiErrorCalloutStyles = () => {
    return mergeStyleSets({
        errorCallout: {
            '.ms-Callout-main': {
                boxSizing: 'border-box',
                width: 340,
                maxWidth: '90vw',
                padding: 16,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
            },
        },
        errors: {
            display: 'flex',
            flexDirection: 'column',
            maxHeight: MAX_LIST_HEIGHT,
            overflowY: 'auto',
        },
    })
}
