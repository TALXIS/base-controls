import type { IPcfContext } from "@pcf/interfaces";
import type { IDataProvider } from "@talxis/client-libraries";
import type { ITheme } from "@theme";
import type { IEventSubscriber, IRuntime, IHookPoint, IStateStore } from "@core";
import type { ILabels, ILabelSet, Labels } from "@labels";
import type { IDatasetControl } from "@controls/dataset-control/runtime/interfaces";
import type { IGridModuleLocator, IGridOpenRecordParameters } from "../../interfaces";
import type { IGridServiceRegistry, IGridServiceMap } from "../interfaces";
import type { ISettings } from "../settings";
import type { IColumns } from "../columns";
import type { ICells } from "../../adapters/cell/root/Cells";
import type { IRows } from "../../adapters/row/Rows";
import type { IGridValidation } from "../validation";
import type { IKeyboard } from "../keyboard";
import type { IFields } from "../fields";
import type { IGridTheme } from "../theme";
import type { IViewport } from "../viewport";
import type { GridAgGridInitialOptionsHook, GridAgGridOptionsHook, GridOpenRecordHook, GridSurfacesHook, IGridSurface } from "./GridRuntime";

/** What the grid raises while it shows data; its mount's events are on `lifecycle`. */
export interface IGridEvents {
    /** Fires once new data is in the grid. */
    onDataLoaded: () => void;
}

export interface IGridHooks {
    /** The options AG Grid reads only once, when it is created. */
    readonly agGridInitialOptions: IHookPoint<GridAgGridInitialOptionsHook>;
    /** Options re-applied whenever a value's reference changes. */
    readonly agGridOptions: IHookPoint<GridAgGridOptionsHook>;
    /** How a record is opened; the provider opens it when no hook does. */
    readonly openRecord: IHookPoint<GridOpenRecordHook>;
    /** What the modules draw over the grid. */
    readonly surfaces: IHookPoint<GridSurfacesHook>;
}

/** The running grid: what `onSetup` and `onLoad` hand you, and what a module's `onLoad` gets. */
export interface IGrid<TServices extends IGridServiceMap = IGridServiceMap> extends IRuntime {
    /** Subscribe to the grid's events. */
    readonly events: IEventSubscriber<IGridEvents>;
    /** What reaches the grid after it is built, and what its modules provide. */
    readonly services: IGridServiceRegistry<TServices>;
    /** The modules the grid was given, by name. */
    readonly modules: IGridModuleLocator;
    readonly hooks: IGridHooks;
    /** What the caller asked the grid to be, with its defaults applied. */
    readonly settings: ISettings;
    /** The column definitions the grid gives AG Grid. */
    readonly columns: IColumns;
    /** Every cell the grid has on screen. */
    readonly cells: ICells;
    /** What is true of a row as a whole. */
    readonly rows: IRows;
    /** What the grid says about the values its records hold. */
    readonly validation: IGridValidation;
    /** The AG Grid theme the grid is drawn in. */
    readonly theme: IGridTheme;
    /** What the user is pressing while the grid is doing something about it. */
    readonly keyboard: IKeyboard;
    /** The fields of the grid's records, saved as the grid saves. */
    readonly fields: IFields;
    /** The grid's vertical scroll and header height. */
    readonly viewport: IViewport;
    /** What the grid's parts keep for the next mount. */
    readonly state: IStateStore;
    readonly pcfContext: IPcfContext;
    readonly datasetControl: IDatasetControl;
    /** Where the records, the columns and the paging come from. */
    readonly provider: IDataProvider;
    /** The Fluent theme the grid mounted with. */
    readonly fluentTheme: ITheme;
    /** The strings of one set, as the grid's labelsService resolves them. */
    getLabels<T extends Labels>(set: ILabelSet<T>): ILabels<T>;
    /** Everything the modules draw over the grid, in order. */
    getSurfaces(): IGridSurface[];
    /** Runs the option hooks again and hands AG Grid the ones that changed. */
    refreshAgGridOptions(): void;
    /** Opens a record as the grid does, through `hooks.openRecord` and then the provider. */
    openRecord(parameters: IGridOpenRecordParameters): void;
}

declare module "@controls/dataset-control/runtime/interfaces" {
    interface IDatasetControlControlMap {
        /** The Grid in the body, while one is drawn. */
        grid: IGrid;
    }
}
