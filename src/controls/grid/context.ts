import { createContext, useContext } from "react";
import type { IGrid } from "./runtime/grid";
import { IGridComponents } from "./components";

export const GridContext = createContext<IGrid>(undefined as unknown as IGrid);
GridContext.displayName = 'Grid';

export const GridComponentsContext = createContext<IGridComponents>({});
GridComponentsContext.displayName = 'GridComponents';

export const useGridComponents = () => useContext(GridComponentsContext);
