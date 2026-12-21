import { EventEmitter, IColumn, IEventEmitter, IInternalDataProvider } from "@talxis/client-libraries";
import { IEventSubscriber } from "@core";
import type { IDatasetControl } from "../../runtime/interfaces";

/** What the quick find raises. */
export interface IQuickFindEvents {
    /** The query was edited. */
    onQueryChanged: () => void;
}

export interface IQuickFindParameters {
    datasetControl: IDatasetControl;
}

/** What the user searches the provider for. */
export interface IQuickFind {
    /** Subscribe to the quick find's events. */
    readonly events: IEventSubscriber<IQuickFindEvents>;
    /** The query in the box, searched or not. */
    getQuery(): string;
    /** Edits the query without searching. */
    setQuery(query: string): void;
    /** The columns a search matches on; empty when the provider cannot search. */
    getColumns(): IColumn[];
    /** Whether the query starts with a wildcard, which searches slowly. */
    isLikeQuery(): boolean;
    /** Searches the provider for the query; asks first when there are unsaved changes. */
    search(): void;
    /** Empties the query and searches again. */
    clear(): void;
}

export class QuickFind implements IQuickFind {
    public readonly events: IEventEmitter<IQuickFindEvents> = new EventEmitter<IQuickFindEvents>();
    private _datasetControl: IDatasetControl;
    //undefined until edited, so the query starts as the provider's
    private _query?: string;

    constructor(parameters: IQuickFindParameters) {
        this._datasetControl = parameters.datasetControl;
    }

    public getQuery(): string {
        return this._query ?? this._provider.getSearchQuery() ?? '';
    }

    /** Edits the query without searching. */
    public setQuery(query: string): void {
        this._query = query;
        this.events.dispatchEvent('onQueryChanged');
    }

    /** The columns a search matches on; empty when the provider cannot search. */
    public getColumns(): IColumn[] {
        return this._provider.getQuickFindColumns();
    }

    /** Whether the query starts with a wildcard, which searches slowly. */
    public isLikeQuery(): boolean {
        return this.getQuery().startsWith('*');
    }

    public search(): void {
        const provider = this._provider;
        provider.executeWithUnsavedChangesBlocker(() => {
            provider.setSearchQuery(this.getQuery());
            provider.refresh();
        });
    }

    public clear(): void {
        this.setQuery('');
        this.search();
    }

    private get _provider(): IInternalDataProvider {
        return this._datasetControl.provider as IInternalDataProvider;
    }
}
