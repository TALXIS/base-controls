import { IPcfContext } from "@pcf/interfaces";
import type { GridApi } from "ag-grid-community";
import type { IDataProvider, IRecord } from "@talxis/client-libraries";
import type { ITheme } from "@theme";
import type { IServiceRegistry, IStateStore } from "@core";
import type { LabelsService } from "@labels";
import type { ISettings } from "./settings";
import type { IGrid } from "./grid";
import type { IColumns } from "./columns";
import type { ICells } from "../adapters/cell/root/Cells";
import type { IKeyboard } from "./keyboard";
import type { IRows } from "../adapters/row/Rows";
import type { IGridValidation } from "./validation";
import type { ISurfaces } from "../adapters/surfaces/Surfaces";
import type { IFields } from "./fields";
import type { IGridTheme } from "./theme";
import type { IViewport } from "./viewport";
import type { IDatasetControl } from "@controls/dataset-control/runtime/interfaces";

/** Everything the grid is made of that a module or your code may use. */
export interface IGridServiceMap {
    /** AG Grid's own api, there once AG Grid is ready; a last resort for what the hooks cannot express. */
    gridApi: GridApi<IRecord>;
    /** What the grid's parts keep for the next mount. */
    state: IStateStore;
    /** What is true of a row as a whole. */
    rows: IRows;
    /** What the grid says about the values its records hold. */
    validation: IGridValidation;
    /** Where the records, the columns and the paging come from. */
    provider: IDataProvider;
    /** The host context. */
    pcfContext: IPcfContext;
    /** Resolves the strings of the grid and its modules. */
    labels: Pick<LabelsService, 'getLabels'>;
    /** The theme the control was given. */
    theme: ITheme;
    /** The AG Grid theme made from it, and the hooks modules edit it through. */
    gridTheme: IGridTheme;
    /** The column definitions and the hooks modules add to them through. */
    columns: IColumns;
    /** What a cell shows and the hooks modules add to it through. */
    cells: ICells;
    /** What the modules draw over the grid. */
    surfaces: ISurfaces;
    /** The fields of the grid's records, saved as the grid saves. */
    fields: IFields;
    /** What the caller asked the grid to be, with its defaults applied. */
    settings: ISettings;
    /** What the user is pressing while the grid is doing something about it. */
    keyboard: IKeyboard;
    /** The grid's vertical scroll and header height. */
    viewport: IViewport;
    /** The running grid. */
    grid: IGrid;
    /** The DatasetControl the grid is inside. */
    datasetControl: IDatasetControl;
    /** The grid's own element, there once it is mounted. */
    gridRoot: HTMLElement;
}

/** The services the grid has only once it is mounted. */
export type IGridDeferredService = 'gridRoot' | 'gridApi';

/** Where the grid's parts find each other; a module passes its own map to see the services it adds. */
export type IGridServiceRegistry<TServices extends IGridServiceMap = IGridServiceMap> = IServiceRegistry<TServices>;
