import { mergeStyleSets } from "@fluentui/react";

export const getFieldOptionSetStyles = () => {
    return mergeStyleSets({
        label: {
            //a cell centres its text by line height, which would draw the label taller than the tag
            lineHeight: '16px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
        },
    });
};
