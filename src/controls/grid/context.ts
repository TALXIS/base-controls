import { createContext, useContext } from "react";
import { IGridServiceRegistry } from "./runtime";
import { IGridComponents } from "./components";

export const GridServicesContext = createContext<IGridServiceRegistry>(undefined as unknown as IGridServiceRegistry);
GridServicesContext.displayName = 'GridServices';

export const GridComponentsContext = createContext<IGridComponents>({});
GridComponentsContext.displayName = 'GridComponents';

export const useGridComponents = () => useContext(GridComponentsContext);
