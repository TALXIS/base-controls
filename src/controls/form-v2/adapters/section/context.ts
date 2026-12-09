import React from "react";
import type { ISection } from "./Section";

export const FormSectionContext = React.createContext<ISection | undefined>(undefined);

/** The section the component is drawn in, if any. */
export const useOptionalFormSection = (): ISection | undefined => {
    return React.useContext(FormSectionContext);
};

/** The section the component is drawn in; throws outside one. */
export const useFormSection = (): ISection => {
    const section = useOptionalFormSection();
    if (!section) {
        throw new Error('A section part needs a FormV2.Section above it.');
    }
    return section;
};
