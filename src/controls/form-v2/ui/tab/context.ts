import * as React from "react";

export interface ITabContext {
    columnsPerRow: number;
}

export const TabContext = React.createContext<ITabContext | null>(null);

export const useFormV2UiTabContext = (): ITabContext | null => {
    return React.useContext(TabContext);
};
