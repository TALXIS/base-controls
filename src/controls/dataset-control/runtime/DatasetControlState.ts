import { IColumn, IDataProvider, ILinkEntityExposedExpression } from "@talxis/client-libraries";
import { IStateStore } from "@core";

/** What the control keeps of a view's provider, for the next time the view is loaded. */
export interface IDatasetControlProviderState {
    /** The columns, as Edit columns left them, without their metadata. */
    columns: Omit<IColumn, 'metadata'>[];
    /** The related entities the columns come from. */
    linking: ILinkEntityExposedExpression[];
    /** The sort the user applied. */
    sorting: ComponentFramework.PropertyHelper.DataSetApi.SortStatus[];
    /** The filter the user applied. */
    filtering: ComponentFramework.PropertyHelper.DataSetApi.FilterExpression | null;
    /** The page size the user picked. */
    pageSize: number;
    /** The page the user was on. */
    pageNumber: number;
    /** What the user searched for. */
    searchQuery: string;
    /** The records the user selected. */
    selectedRecordIds: string[];
}

export interface IDatasetControlStateParameters {
    /** The control's entry in the state store. */
    store: IStateStore;
}

const VIEW_ID_KEY = 'viewId';
const VIEWS_KEY = 'views';
const PROVIDER_KEY = 'provider';
const PARTS_KEY = 'parts';
//the entry of a control whose onLoad returns no views
const NO_VIEW_KEY = '';

/** Keeps the view the control was on, and for each view the provider's setup and what the parts keep. */
export class DatasetControlState {
    private _store: IStateStore;

    constructor(parameters: IDatasetControlStateParameters) {
        this._store = parameters.store;
    }

    /** The view the control is on, to load first. */
    public getViewId(): string | undefined {
        return this._store.get<string>(VIEW_ID_KEY);
    }

    public setViewId(viewId: string | undefined): void {
        this._store.set(VIEW_ID_KEY, viewId);
    }

    /** What the parts keep while the view is shown. */
    public getViewStore(viewId: string | undefined): IStateStore {
        return this._getView(viewId).scope(PARTS_KEY);
    }

    /** The provider's setup kept for the view. */
    public getProviderState(viewId: string | undefined): Partial<IDatasetControlProviderState> | undefined {
        return this._getView(viewId).get<Partial<IDatasetControlProviderState>>(PROVIDER_KEY);
    }

    /** Replaces what is kept of the view's provider; the rest is left as the view sets it up. */
    public setProviderState(viewId: string | undefined, state: Partial<IDatasetControlProviderState>): void {
        this._getView(viewId).set(PROVIDER_KEY, state);
    }

    /** Puts the setup kept for the view, but its columns, onto its provider, before it loads. */
    public restore(provider: IDataProvider, viewId: string | undefined): void {
        const state = this.getProviderState(viewId);
        if (!state) {
            return;
        }
        if (state.linking) {
            provider.setLinking(state.linking);
        }
        if (state.sorting) {
            provider.setSorting(state.sorting);
        }
        if (state.filtering !== undefined) {
            provider.setFiltering(state.filtering);
        }
        if (state.pageSize !== undefined) {
            provider.getPaging().setPageSize(state.pageSize);
        }
        if (state.pageNumber !== undefined) {
            provider.getPaging().setPageNumber(state.pageNumber);
        }
        if (state.searchQuery !== undefined) {
            provider.setSearchQuery(state.searchQuery);
        }
        if (state.selectedRecordIds) {
            provider.setSelectedRecordIds(state.selectedRecordIds);
        }
    }

    /** Keeps the provider's setup for the view it shows. */
    public save(provider: IDataProvider, viewId: string | undefined): void {
        this._getView(viewId).set<IDatasetControlProviderState>(PROVIDER_KEY, {
            columns: provider.getColumns().map(({ metadata, ...column }) => column),
            linking: provider.getLinking(),
            sorting: provider.getSorting(),
            filtering: provider.getFiltering(),
            pageSize: provider.getPaging().pageSize,
            pageNumber: provider.getPaging().pageNumber,
            searchQuery: provider.getSearchQuery(),
            selectedRecordIds: provider.getSelectedRecordIds(),
        });
    }

    private _getView(viewId: string | undefined): IStateStore {
        return this._store.scope(VIEWS_KEY).scope(viewId ?? NO_VIEW_KEY);
    }
}
