import { mergeStyleSets } from "@fluentui/react";

export const getPersonOptionStyles = () => mergeStyleSets({
    persona: {
        margin: 0,
        '.ms-Persona-primaryText': {
            fontSize: 'inherit',
            color: 'inherit',
        },
    },
});
