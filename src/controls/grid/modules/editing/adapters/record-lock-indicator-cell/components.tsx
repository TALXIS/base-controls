import { ICellContainerComponents } from "../../../../ui/cell/container";
import { ILockIconComponents } from "../../../../ui/cell/lock-icon";

/** The replaceable pieces of the lock cell, by the part they belong to. */
export interface ILockIndicatorCellComponents {
    /** The element the lock is drawn in. */
    container?: Partial<ICellContainerComponents>;
    /** The lock itself. */
    lockIcon?: Partial<ILockIconComponents>;
}
