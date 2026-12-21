import type { IDataProvider } from "@talxis/client-libraries";
import type { IDatasetControlView, IDatasetControlViewDefinition } from "./interfaces";

/** A store for a control with one view: the provider as it is. */
export interface IDatasetControlSingleViewStore {
    /** The provider every part works on. */
    readonly provider: IDataProvider;
    getViews?: never;
    getView?: never;
    setDefaultView?: never;
}

/** A store for a control with views to switch between. */
export interface IDatasetControlViewsStore<TData = unknown> {
    /** The provider every part works on. */
    readonly provider: IDataProvider;
    getViews(): Promise<IDatasetControlView[]>;
    /** Sets the provider up for the view and returns its columns, with any totals or grouping. */
    getView(viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition<TData>>;
    /** Makes the view the user's default; left out when the host cannot keep one. */
    setDefaultView?(viewId: string): Promise<void>;
}

/** What the host gives a mount: its provider, and its views when it has them. */
export type IDatasetControlStore<TData = unknown> = IDatasetControlSingleViewStore | IDatasetControlViewsStore<TData>;
