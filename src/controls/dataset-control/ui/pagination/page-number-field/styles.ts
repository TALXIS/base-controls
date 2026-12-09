import { mergeStyleSets } from "@fluentui/react";

export const getPageNumberFieldStyles = () => mergeStyleSets({
    datasetControlPageNumberField: {
        width: 56,
        selectors: {
            '.ms-TextField-field': {
                textAlign: 'center',
                paddingLeft: 4,
                paddingRight: 4,
                fontVariantNumeric: 'tabular-nums',
            },
        },
    },
});
