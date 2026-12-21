import React from "react";
import type { ITab } from "./Tab";

export const FormTabContext = React.createContext<ITab | undefined>(undefined);

/** The tab the component is drawn in, if any. */
export const useOptionalFormTab = (): ITab | undefined => {
    return React.useContext(FormTabContext);
};
