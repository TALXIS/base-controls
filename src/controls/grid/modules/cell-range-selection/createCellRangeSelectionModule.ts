import { CellSelectionOptions } from "ag-grid-community";
import { CellSelectionModule } from "ag-grid-enterprise";
import { IRecord } from "@talxis/client-libraries";
import { IGridModule } from "../../interfaces";
import { CellRangeSelection } from "./CellRangeSelection";

/** The cell-range options AG Grid takes, as a caller may set them. */
export type IGridCellRangeSelectionOptions = CellSelectionOptions<IRecord>;

export interface ICellRangeSelectionModule extends IGridModule<'cellRangeSelection'> { }

declare module "../../interfaces" {
    interface IGridModuleMap {
        /** Highlighting cells by dragging across them. */
        cellRangeSelection: CellRangeSelection;
    }
}

/** Builds the module that lets cells be highlighted by dragging across them. */
export const createCellRangeSelectionModule = (options?: IGridCellRangeSelectionOptions): ICellRangeSelectionModule => ({
    name: 'cellRangeSelection',
    agGridModules: [CellSelectionModule],
    onLoad: grid => new CellRangeSelection({ grid, options }),
});
