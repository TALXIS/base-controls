import type { IEmptyStateComponents } from "@controls/dataset-control/ui/empty-state";
import type { IRowErrorComponents } from "./ui/row/error";
import type { IRowLoadingComponents } from "./ui/row/loading";

/** The replaceable pieces of what the grid draws over its rows. */
export interface IGridOverlayComponents {
    /** What the grid shows while it has no rows. */
    emptyState?: Partial<IEmptyStateComponents>;
}

/** The replaceable pieces of the rows the grid draws in place of records. */
export interface IGridRowComponents {
    /** What a row shows while its records load. */
    loading?: Partial<IRowLoadingComponents>;
    /** What a row shows when its records failed. */
    error?: Partial<IRowErrorComponents>;
}

/** The replaceable pieces of what the grid draws itself, by the piece they belong to. */
export interface IGridComponents {
    overlays?: IGridOverlayComponents;
    rows?: IGridRowComponents;
}
