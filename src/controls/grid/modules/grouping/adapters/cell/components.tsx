import { IGridCellRendererComponents } from "../../../../adapters/cell/renderer/components";
import { ICountComponents } from "../../ui/count";
import { IToggleComponents } from "../../ui/toggle";

/** The replaceable pieces of a group row's grouped cell, by the part they belong to. */
export interface ICellComponents extends Pick<IGridCellRendererComponents, 'container' | 'loading' | 'control' | 'columnControl' | 'commands'> {
    /** The chevron that opens and closes the group. */
    toggle?: Partial<IToggleComponents>;
    /** How many records the group holds. */
    count?: Partial<ICountComponents>;
}
