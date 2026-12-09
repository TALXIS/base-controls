import type { IGridCellRendererComponents } from "@controls/grid";
import type { INameCellComponents as IUiNameCellComponents } from "../../ui/name-cell";

/** The replaceable pieces of the name cell, by the part they belong to. */
export interface INameCellComponents extends IGridCellRendererComponents {
    /** The struck-through name. */
    name?: Partial<IUiNameCellComponents>;
}
