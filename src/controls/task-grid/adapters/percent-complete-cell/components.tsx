import type { IGridCellRendererComponents } from "@controls/grid";
import type { ICellProgressComponents } from "../../ui/percent-complete-cell/progress";

/** The replaceable pieces of the percent complete cell, by the part they belong to. */
export interface IPercentCompleteCellComponents extends IGridCellRendererComponents {
    /** The bar drawn while the cell is not being edited. */
    progress?: Partial<ICellProgressComponents>;
}
