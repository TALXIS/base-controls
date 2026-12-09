import type { IGrid } from "../../runtime/grid";
import { IGridAgGridOptions } from "../../runtime/grid";
import { GRID_MODULE_PRIORITY } from "../priorities";
import { IGridClipboardOptions } from "./createClipboardModule";

export interface IClipboardParameters {
    grid: IGrid;
    options?: IGridClipboardOptions;
}

/** Copying out of the grid. */
export class Clipboard {
    private _grid: IGrid;
    private _options?: IGridClipboardOptions;

    constructor(parameters: IClipboardParameters) {
        this._grid = parameters.grid;
        this._options = parameters.options;
        this._addHooks();
    }

    private _addHooks(): void {
        this._grid.hooks.agGridOptions.add(this._onAgGridOptions, GRID_MODULE_PRIORITY.clipboard);
    }

    private _onAgGridOptions = (result: IGridAgGridOptions): void => {
        result.options = { ...result.options, ...this._options };
    };
}
