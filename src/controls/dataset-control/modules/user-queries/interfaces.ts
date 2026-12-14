import type { IColumn, IDataProvider, ILinkEntityExposedExpression } from "@talxis/client-libraries";
import type { IDatasetControlModule, IDatasetControlViewControl, IDatasetControlViewGrouping, IDatasetControlViewParameters } from "../../runtime/interfaces";

/** What a user view keeps of a column; the provider fills in the rest. */
export type IUserQueryColumn = Pick<IColumn, 'name' | 'isHidden' | 'isPersistent' | 'order' | 'visualSizeFactor' | 'grouping' | 'aggregation'>;

/** What a user view keeps. */
export interface IUserQueryView<TData = unknown> {
    columns: IUserQueryColumn[];
    /** The related entities its columns come from. */
    linking?: ILinkEntityExposedExpression[];
    grouping?: IDatasetControlViewGrouping;
    data?: TData;
    control?: IDatasetControlViewControl;
    parameters?: IDatasetControlViewParameters;
}

/** What a user view saves beside its columns, by key; each part adds the keys it saves. */
export interface IUserQuerySavedValueMap { }

/** A user view as the view switcher lists it. */
export interface IUserQueryListItem {
    id: string;
    name: string;
    /** The user's default; it outranks the default of the control's own views. */
    default?: boolean;
    /** Opened when the control has kept no view, ahead of every default. */
    requested?: boolean;
}

/** Where the user's views are kept. */
export interface IUserQueriesStore<TData = unknown> {
    /** The user's views, sorted as listed. */
    getViews(): Promise<IUserQueryListItem[]>;
    /** Sets the provider up for the view and returns what it keeps. */
    getView(viewId: string, provider: IDataProvider): Promise<IUserQueryView<TData>>;
    /** Saves a new view and returns its id. */
    createView(name: string, view: IUserQueryView<TData>): Promise<string>;
    updateView(viewId: string, view: IUserQueryView<TData>): Promise<void>;
    /** Marks the view as the user's default and clears the others; `undefined` clears them all. */
    setDefaultView?(viewId: string | undefined): Promise<void>;
    /** The views as records Manage views renames and deletes. */
    createManageProvider(): IDataProvider;
}

/** The user's own views, listed with the control's and managed through `DatasetControl.UserQueries`. */
export interface IUserQueriesModule<TData = unknown> extends IDatasetControlModule<'userQueries'> { }
