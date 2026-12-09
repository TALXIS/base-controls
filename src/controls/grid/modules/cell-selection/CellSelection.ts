import type { IGrid } from "../../runtime/grid";
import { IGridAgGridOptions } from "../../runtime/grid";
import { GRID_MODULE_PRIORITY } from "../priorities";
import { IGridCellSelectionOptions } from "./createCellSelectionModule";

export interface ICellSelectionParameters {
    grid: IGrid;
    options?: IGridCellSelectionOptions;
}

/** Cells highlighted by dragging across them. */
export class CellSelection {
    private _grid: IGrid;
    private _options?: IGridCellSelectionOptions;

    constructor(parameters: ICellSelectionParameters) {
        this._grid = parameters.grid;
        this._options = parameters.options;
        this._addHooks();
    }

    private _addHooks(): void {
        this._grid.hooks.agGridOptions.add(this._onAgGridOptions, GRID_MODULE_PRIORITY.cellSelection);
    }

    private _onAgGridOptions = (result: IGridAgGridOptions): void => {
        result.options.cellSelection = this._options ?? true;
    };
}
