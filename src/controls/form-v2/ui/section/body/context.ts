import * as React from "react";
import type { ISectionBodyProps } from "./SectionBody";

export interface ISectionBodyContext extends Pick<ISectionBodyProps, 'labelWidth' | 'cellLabelPosition' | 'cellLabelCollapseBreakpoint'> {
    columnsPerRow: number;
    containerWidth: number;
}

export const SectionBodyContext = React.createContext<ISectionBodyContext | null>(null);

export const useFormV2UiSectionBodyContext = (): ISectionBodyContext | null => {
    return React.useContext(SectionBodyContext);
};
