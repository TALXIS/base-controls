import type { ComponentProps } from "react";
import type { Grid, IGridCellRendererComponents } from "@controls/grid";
import type { ICellIndentComponents } from "../../ui/tree-cell/indent";

/** The replaceable pieces of the subject cell, by the part they belong to. */
export interface ITreeCellComponents extends IGridCellRendererComponents {
    /** The room that shows how deep in the tree the task is. */
    indent?: Partial<ICellIndentComponents>;
    /** The chevron that opens and closes the task. */
    toggle?: ComponentProps<typeof Grid.Grouping.Ui.Toggle>['components'];
}
