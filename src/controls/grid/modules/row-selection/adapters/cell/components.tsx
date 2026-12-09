import { ICellContainerComponents } from "../../../../ui/cell/container";
import { ICheckboxComponents } from "../../ui/checkbox";

/** The replaceable pieces of a row's checkbox cell, by the part they belong to. */
export interface ICellComponents {
    /** The element the checkbox is drawn in. */
    container?: Partial<ICellContainerComponents>;
    checkbox?: Partial<ICheckboxComponents>;
}
