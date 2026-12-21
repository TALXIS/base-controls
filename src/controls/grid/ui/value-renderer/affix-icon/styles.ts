import { mergeStyleSets } from "@fluentui/react";
import { IAlignment } from "@core";

export const getAffixIconStyles = (position: 'prefix' | 'suffix', alignment: IAlignment) => {
    //a right-aligned column reads outwards from its edge
    const isMirrored = alignment === 'right';
    const isSuffix = position === 'suffix';
    return mergeStyleSets({
        affixIcon: {
            //centred beside a value of any number of lines
            alignSelf: 'center',
            order: isSuffix === isMirrored ? -1 : 1,
            //suffixes line up along the far edge
            ...isSuffix && alignment !== 'center' && (isMirrored ? { marginRight: 'auto' } : { marginLeft: 'auto' }),
            //an image icon has no size of its own
            '& img': {
                width: 18,
            },
        },
    });
};
