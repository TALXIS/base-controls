import { ICellCommandsComponents } from "../../../ui/cell/commands";
import { ICellControlComponents } from "../../../ui/cell/control";
import { IFieldErrorComponents } from "../../../ui/cell/field-error";
import { ICellLoadingComponents } from "../../../ui/cell/loading";
import { ILockIconComponents } from "../../../ui/cell/lock-icon";
import { IColumnControlComponents } from "../column-control/components";
import { ICellRootComponents } from "../root/CellRoot";

/** The pieces every cell is built from, drawn whether it is being edited or not. */
export interface IGridCellComponents extends ICellRootComponents {
    /** What is drawn while the cell waits. */
    loading?: Partial<ICellLoadingComponents>;
    /** The room the cell's value is drawn in. */
    control?: Partial<ICellControlComponents>;
    /** What the column draws for the cell's value, or the input while it is being edited. */
    columnControl?: Partial<IColumnControlComponents>;
}

/** The replaceable pieces of a cell, by the part they belong to. */
export interface IGridCellRendererComponents extends IGridCellComponents {
    /** What the cell says about a value the record refuses. */
    fieldError?: Partial<IFieldErrorComponents>;
    /** What the cell offers to do. */
    commands?: Partial<ICellCommandsComponents>;
    /** What says the cell is locked for its record. */
    lockIcon?: Partial<ILockIconComponents>;
}
