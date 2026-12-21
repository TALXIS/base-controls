import type { GridApi } from "ag-grid-community";
import type { IRecord } from "@talxis/client-libraries";
import type { IServiceRegistry } from "@core";

/** What reaches the grid only after it is built, and what its modules provide. */
export interface IGridServiceMap {
    /** AG Grid's own api, there once AG Grid is ready; a last resort for what the hooks cannot express. */
    gridApi: GridApi<IRecord>;
    /** The grid's own element, there once it is mounted. */
    gridRoot: HTMLElement;
}

/** The services the grid has only once it is mounted. */
export type IGridDeferredService = 'gridRoot' | 'gridApi';

/** Where what arrives later is found; a module passes its own map to see the services it adds. */
export type IGridServiceRegistry<TServices extends IGridServiceMap = IGridServiceMap> = IServiceRegistry<TServices>;
