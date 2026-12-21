import { createContext, useContext } from "react";

export interface ILookupManySelectContext {
    renderPill: (reference: ComponentFramework.EntityReference, disabled: boolean) => React.ReactNode;
    renderOption: (reference: ComponentFramework.EntityReference) => React.ReactNode;
}

export const LookupManySelectContext = createContext<ILookupManySelectContext | null>(null);

/** The picker a react-select slot is drawn in. */
export const useLookupManySelectContext = (): ILookupManySelectContext => useContext(LookupManySelectContext)!;
