import { createContext, useContext } from "react";
import { IColumnHeader } from "./ColumnHeader";

export const GridColumnHeaderContext = createContext<IColumnHeader | undefined>(undefined);
GridColumnHeaderContext.displayName = 'GridColumnHeader';

/** A new symbol each time `HeaderRoot` is asked to draw the header again. */
export const GridColumnHeaderRevisionContext = createContext<symbol>(Symbol('columnHeaderRevision'));
GridColumnHeaderRevisionContext.displayName = 'GridColumnHeaderRevision';

/** The header this component is drawing. */
export const useGridColumnHeader = (): IColumnHeader => {
    const header = useContext(GridColumnHeaderContext);
    useContext(GridColumnHeaderRevisionContext);
    if (!header) {
        throw new Error('This has to be drawn inside Grid.ColumnHeader.Root, which is what creates the header it belongs to.');
    }
    return header;
};
