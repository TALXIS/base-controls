import { createContext } from "react";
import { IGridControl } from "../control/GridControl";

export const GridControlContext = createContext<IGridControl | undefined>(undefined);
GridControlContext.displayName = 'GridControl';

