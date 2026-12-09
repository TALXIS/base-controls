import { mergeStyleSets } from "@fluentui/react";

export const getAffixIconStyles = () => mergeStyleSets({
    //an image icon has no size of its own
    affixIcon: {
        '& img': {
            width: 18,
        },
    },
});
