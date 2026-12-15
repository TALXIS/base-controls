import type { ITheme } from "@fluentui/react";
import type { IColumn, IDataProvider, ILinkEntityExposedExpression } from "@talxis/client-libraries";
import type { IHookPoint, IRuntime, IRuntimeModule, IServiceLocator, IServiceRegistry, IStateStore } from "@core";
import type { ILabels, ILabelSet, Labels } from "@labels";
import type { IViewSwitcher } from "../adapters/view-switcher/ViewSwitcher";
import type { IQuickFind } from "../adapters/quick-find/QuickFind";
import type { IPagination } from "../adapters/pagination/Pagination";
import type { IPageSizeSwitcher } from "../adapters/page-size-switcher/PageSizeSwitcher";
import type { IEditColumns } from "../adapters/edit-columns/EditColumns";
import type { IDatasetControlRibbon } from "../adapters/ribbon/DatasetControlRibbon";
import type { IDatasetControlStore } from "./DatasetControlStore";

/** A header views are listed under in the view switcher. */
export interface IDatasetControlViewGroup {
    id: string;
    name: string;
}

/** What a view sets up, resolved only when it is opened. */
/** A view's column; what it leaves out comes from the provider's available columns. */
export type IDatasetControlViewColumn = Pick<IColumn, 'name'> & Partial<IColumn>;

/** Which control draws a view's records, and how. */
/** Which parts a dataset control draws around a view's records; a part left unset is hidden. */
export interface IDatasetControlViewParameters {
    enableViewSwitcher?: boolean;
    enableQuickFind?: boolean;
    enableCommandBar?: boolean;
    enableEditColumns?: boolean;
    enablePagination?: boolean;
    enablePageSizeSwitcher?: boolean;
    enableRecordCount?: boolean;
}
export interface IDatasetControlViewControl {
    name?: string;
    parameters?: { [name: string]: unknown };
}

/** How a view's grouped columns form groups. */
export interface IDatasetControlViewGrouping {
    /** `nested` makes a level per grouped column, `flat` one level per combination of their values. */
    type: 'nested' | 'flat';
}

export interface IDatasetControlViewDefinition<TData = unknown> {
    /** The columns the view shows, completed from the provider's available columns and set on it. */
    columns: IDatasetControlViewColumn[];
    /** The related entities the view's columns come from, set on the provider with them. */
    linking?: ILinkEntityExposedExpression[];
    /** Set on the provider before it loads; left out means `nested`. */
    grouping?: IDatasetControlViewGrouping;
    /** What else the view carries, read through `getView().data`. */
    data?: TData;
    /** Read through `getView().control`; a user view saves it with its columns. */
    control?: IDatasetControlViewControl;
    /** Read through `getView().parameters`; a user view saves it with its columns. */
    parameters?: IDatasetControlViewParameters;
}

/** A view the user can switch to; the store opens it. */
export interface IDatasetControlView {
    /** Unique among the control's views. */
    id: string;
    /** Shown in the view switcher. */
    name: string;
    /** The header the view is listed under; views without one are listed under "System views". */
    group?: IDatasetControlViewGroup;
    /** Opened when the control has kept no view of its own. */
    default?: boolean;
    /** Opened when the control has kept no view, ahead of `default`. */
    requested?: boolean;
}

/** A view as it is opened, with what it sets up. */
export type IDatasetControlResolvedView<TData = unknown> = IDatasetControlView & IDatasetControlViewDefinition<TData>;

/** The modules a DatasetControl loaded, by name; each module adds its own entry. */
export interface IDatasetControlModuleMap { }

/** A feature of the control, loaded on every mount before the control's `onLoad`. */
export interface IDatasetControlModule<TName extends keyof IDatasetControlModuleMap = keyof IDatasetControlModuleMap> extends IRuntimeModule<IDatasetControlModuleMap, TName, IDatasetControl> { }

/** Looks up the modules the control loaded. */
export type IDatasetControlModuleLocator = IServiceLocator<IDatasetControlModuleMap>;

/** Something a module draws in the DatasetControl. */
export interface IDatasetControlSurface {
    key: string;
    /** What it draws, or `null` while the module has nothing to show. */
    onRender: () => JSX.Element | null;
}

/** A hook over what the modules draw in the DatasetControl. */
export type DatasetControlSurfacesHook = (surfaces: IDatasetControlSurface[]) => void;

export interface IDatasetControlHooks {
    /** What the modules draw in the DatasetControl. */
    readonly surfaces: IHookPoint<DatasetControlSurfacesHook>;
}

/** The DatasetControl as its consumer drives it; a new one for every mount. */
export interface IDatasetControl<TData = unknown> extends IRuntime {
    /** Switches between the views; there from `onSetup` on, drawn or not. */
    readonly viewSwitcher: IViewSwitcher;
    /** The ribbon's hooks and the drawn ribbon; there from `onSetup` on, drawn or not. */
    readonly ribbon: IDatasetControlRibbon;
    /** Searches the provider; there from `onSetup` on, drawn or not. */
    readonly quickFind: IQuickFind;
    /** Moves the provider between its pages; there from `onSetup` on, drawn or not. */
    readonly pagination: IPagination;
    /** Sets how many records a page holds; there from `onSetup` on, drawn or not. */
    readonly pageSizeSwitcher: IPageSizeSwitcher;
    /** Opens and saves the column editor; there from `onSetup` on, drawn or not. */
    readonly editColumns: IEditColumns;
    /** The modules the control loaded, by name. */
    readonly modules: IDatasetControlModuleLocator;
    readonly hooks: IDatasetControlHooks;
    /** What the control provides by key; observe `provider` to reach it before its first page loads. */
    readonly services: IDatasetControlServiceRegistry;
    /** The controls drawn inside the control, such as the grid; each is there only while it is drawn. */
    readonly controls: IServiceRegistry<IDatasetControlControlMap>;
    /** The provider shown; throws until `onLoad` has handed it over, so read it from `onReady` on. */
    readonly provider: IDataProvider;
    /** The store `onLoad` returned; throws until it has returned, so read it from `onReady` on. */
    readonly store: IDatasetControlStore;
    /** The views of this mount, from `onLoad`; empty before they loaded. */
    getViews(): IDatasetControlView[];
    /** Everything the modules draw in the control, in order. */
    getSurfaces(): IDatasetControlSurface[];
    /** The view the provider shown is for. */
    getViewId(): string | undefined;
    /** That view as it was resolved, with its columns and data. */
    getView(): IDatasetControlResolvedView<TData> | undefined;
    /** Mounts the control anew on the view; asks first when there are unsaved changes. */
    loadView(viewId: string): Promise<void>;
    /** Mounts the control anew on the current view; asks first when there are unsaved changes. */
    reload(): Promise<void>;
    /** The strings of one set, as the control's `LabelsProvider` gives them. */
    getLabels<T extends Labels>(set: ILabelSet<T>): ILabels<T>;
    /** The Fluent theme the control is drawn in. */
    getTheme(): ITheme;
    /** The control's height, as the `height` prop gives it. */
    getHeight(): string | undefined;
    /** Where the parts keep their state for a view: the one shown, unless another is given. */
    getViewStateStore(viewId?: string): IStateStore;
}

export interface IDatasetControlServiceMap {
    /** The provider `onLoad` handed over, there before its view resolves. */
    provider: IDataProvider;
}

export type IDatasetControlServiceRegistry = IServiceRegistry<IDatasetControlServiceMap>;

/** The controls drawn inside the control, by key; each control adds its own entry. */
export interface IDatasetControlControlMap { }
