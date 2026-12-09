import { mergeStyleSets } from "@fluentui/react";

export const getLookupManyUiPersonOptionStyles = () => mergeStyleSets({
    persona: {
        margin: 0,
        '.ms-Persona-primaryText': {
            fontSize: 'inherit',
            color: 'inherit',
        },
    },
});
