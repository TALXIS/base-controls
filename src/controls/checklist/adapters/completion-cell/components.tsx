import type { IGridCellRendererComponents } from "@controls/grid";
import type { ICompletionCheckboxComponents } from "../../ui/completion-checkbox";

/** The replaceable pieces of the completion cell, by the part they belong to. */
export interface ICompletionCellComponents extends IGridCellRendererComponents {
    /** The check an item is ticked off with. */
    checkbox?: Partial<ICompletionCheckboxComponents>;
}
