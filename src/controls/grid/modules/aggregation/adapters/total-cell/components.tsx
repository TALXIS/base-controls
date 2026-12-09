import { IGridCellRendererComponents } from "../../../../adapters/cell/renderer/components";
import { ITotalValueComponents } from "../../ui/total-value";

/** The replaceable pieces of a column's cell in the total row, by the part they belong to. */
export interface ITotalCellComponents extends Pick<IGridCellRendererComponents, 'container' | 'loading' | 'commands'> {
    /** What the total reads as. */
    totalValue?: Partial<ITotalValueComponents>;
}
