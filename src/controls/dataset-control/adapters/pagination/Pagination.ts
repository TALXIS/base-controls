import { EventEmitter, IDataProvider, IEventEmitter, IInternalDataProvider } from "@talxis/client-libraries";
import { IEventSubscriber } from "@core";
import type { IDatasetControl } from "../../runtime/interfaces";

/** What the pagination raises. */
export interface IPaginationEvents {
    /** The page changed, or a page started loading. */
    onPagingChanged: () => void;
}

export interface IPaginationParameters {
    datasetControl: IDatasetControl;
}

//what the provider reports past its count limit
const TOTAL_OVER_LIMIT = -1;
const RECORD_COUNT_LIMIT = 5000;

/** Moves the provider between its pages. */
export interface IPagination {
    /** Subscribe to the pagination's events. */
    readonly events: IEventSubscriber<IPaginationEvents>;
    /** The current page, counted from 1. */
    getPageNumber(): number;
    /** How many pages there are; `undefined` when the provider does not count its records. */
    getPageCount(): number | undefined;
    /** Whether the provider stopped counting at its limit, so {@link getPageCount} is a lower bound. */
    isPageCountLimited(): boolean;
    /** Whether the provider is loading. */
    isLoading(): boolean;
    /** Whether there is a page before this one and nothing is loading. */
    canMovePrevious(): boolean;
    /** Whether there is a page after this one and nothing is loading. */
    canMoveNext(): boolean;
    /** Whether the last page is known, is not this one, and nothing is loading. */
    canMoveLast(): boolean;
    /** Loads the first page; asks first when there are unsaved changes. */
    moveFirst(): void;
    /** Loads the previous page; asks first when there are unsaved changes. */
    movePrevious(): void;
    /** Loads the next page; asks first when there are unsaved changes. */
    moveNext(): void;
    /** Loads the last page; asks first when there are unsaved changes. */
    moveLast(): void;
    /** Loads `pageNumber`, kept within the known pages; asks first when there are unsaved changes. */
    moveTo(pageNumber: number): void;
}

export class Pagination implements IPagination {
    public readonly events: IEventEmitter<IPaginationEvents> = new EventEmitter<IPaginationEvents>();
    private _datasetControl: IDatasetControl;

    constructor(parameters: IPaginationParameters) {
        this._datasetControl = parameters.datasetControl;
        this._datasetControl.services.observe('provider', this._attachProvider);
    }

    public getPageNumber(): number {
        return this._paging.pageNumber;
    }

    public getPageCount(): number | undefined {
        const { totalResultCount, pageSize } = this._paging;
        if (totalResultCount === undefined) {
            return undefined;
        }
        const recordCount = totalResultCount === TOTAL_OVER_LIMIT ? RECORD_COUNT_LIMIT : totalResultCount;
        return Math.max(1, Math.ceil(recordCount / pageSize));
    }

    public isPageCountLimited(): boolean {
        return this._paging.totalResultCount === TOTAL_OVER_LIMIT;
    }

    public isLoading(): boolean {
        return this._provider.isLoading();
    }

    public canMovePrevious(): boolean {
        return this._paging.hasPreviousPage && !this._provider.isLoading();
    }

    public canMoveNext(): boolean {
        return this._paging.hasNextPage && !this._provider.isLoading();
    }

    public canMoveLast(): boolean {
        return this._lastPageNumber !== undefined && this.getPageNumber() < this._lastPageNumber && !this._provider.isLoading();
    }

    public moveFirst(): void {
        this._provider.executeWithUnsavedChangesBlocker(() => this._paging.reset());
    }

    public movePrevious(): void {
        this.moveTo(this.getPageNumber() - 1);
    }

    public moveNext(): void {
        this._load(this.getPageNumber() + 1);
    }

    public moveLast(): void {
        if (this._lastPageNumber !== undefined) {
            this.moveTo(this._lastPageNumber);
        }
    }

    public moveTo(pageNumber: number): void {
        this._load(Math.min(Math.trunc(pageNumber), this._getHighestKnownPageNumber()));
    }

    private _load(pageNumber: number): void {
        const target = Math.max(1, pageNumber);
        if (target === this.getPageNumber() || this._provider.isLoading()) {
            return;
        }
        this._provider.executeWithUnsavedChangesBlocker(() => this._paging.loadExactPage(target));
    }

    //past the count limit only the counted pages are known to exist
    private _getHighestKnownPageNumber(): number {
        const pageCount = this.getPageCount();
        return pageCount === undefined ? Infinity : Math.max(pageCount, this.getPageNumber());
    }

    private get _provider(): IInternalDataProvider {
        return this._datasetControl.provider as IInternalDataProvider;
    }

    private get _paging() {
        return this._provider.getPaging();
    }

    //past the count limit there are more pages than the count says
    private get _lastPageNumber(): number | undefined {
        return this.isPageCountLimited() ? undefined : this.getPageCount();
    }

    private _attachProvider = (provider: IDataProvider): (() => void) => {
        const unsubscribes = [
            provider.addEventListener('onNewDataLoaded', this._onPagingChanged),
            provider.addEventListener('onLoading', this._onPagingChanged),
        ];
        return () => unsubscribes.forEach(unsubscribe => unsubscribe());
    };

    private _onPagingChanged = (): void => {
        this.events.dispatchEvent('onPagingChanged');
    };
}
