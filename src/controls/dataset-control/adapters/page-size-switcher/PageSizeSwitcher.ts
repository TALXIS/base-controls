import { EventEmitter, IEventEmitter, IInternalDataProvider } from "@talxis/client-libraries";
import { IEventSubscriber, IServiceRegistry, ServiceRegistry } from "@core";
import type { IDatasetControl } from "../../runtime/interfaces";

/** What the page size switcher raises. */
export interface IPageSizeSwitcherEvents {
    /** Fires when the user sets the page size. */
    onPageSizeChanged: (pageSize: number) => void;
}

/** Which records of how many the current page shows. */
export interface IDatasetControlRecordRange {
    /** The first record on the page, counted from 1; `0` when the page is empty. */
    first: number;
    /** With a trailing `+` when the provider has more pages but no total. */
    last: string;
    /** `undefined` when the provider does not count; `'5000+'` past its count limit. */
    total?: string;
}

export interface IPageSizeSwitcherParameters {
    datasetControl: IDatasetControl;
}

/** What a drawn `DatasetControl.PageSizeSwitcher` hands the switcher. */
export interface IPageSizeSwitcherAdapterParameters {
    /** The sizes the menu offers; {@link DEFAULT_PAGE_SIZES} when left out. */
    pageSizes?: number[];
}

/** What reaches the switcher after it is built. */
export interface IPageSizeSwitcherServiceMap {
    /** The drawn adapter's latest parameters. */
    parameters: () => IPageSizeSwitcherAdapterParameters;
}

/** The sizes the page size switcher offers unless it is given its own. */
export const DEFAULT_PAGE_SIZES = [25, 50, 75, 100, 250];
//what the provider reports past its count limit
const TOTAL_OVER_LIMIT = -1;

/** How many records a page holds, and which of them the page shows. */
export interface IPageSizeSwitcher {
    /** Subscribe to the switcher's events. */
    readonly events: IEventSubscriber<IPageSizeSwitcherEvents>;
    readonly services: IServiceRegistry<IPageSizeSwitcherServiceMap>;
    /** How many records a page holds. */
    getPageSize(): number;
    /** The sizes the drawn adapter offers; throws while none is drawn. */
    getPageSizes(): number[];
    /** Whether the provider is loading. */
    isLoading(): boolean;
    /** Loads the records in pages of `pageSize`; asks first when there are unsaved changes. */
    setPageSize(pageSize: number): void;
    /** Which records of how many the current page shows. */
    getRecordRange(): IDatasetControlRecordRange;
}

export class PageSizeSwitcher implements IPageSizeSwitcher {
    public readonly events: IEventEmitter<IPageSizeSwitcherEvents> = new EventEmitter<IPageSizeSwitcherEvents>();
    public readonly services = new ServiceRegistry<IPageSizeSwitcherServiceMap>();
    private _datasetControl: IDatasetControl;

    constructor(parameters: IPageSizeSwitcherParameters) {
        this._datasetControl = parameters.datasetControl;
    }

    public getPageSize(): number {
        return this._paging.pageSize;
    }

    public getPageSizes(): number[] {
        return this.services.get('parameters')().pageSizes ?? DEFAULT_PAGE_SIZES;
    }

    public isLoading(): boolean {
        return this._provider.isLoading();
    }

    public setPageSize(pageSize: number): void {
        const provider = this._provider;
        provider.executeWithUnsavedChangesBlocker(() => {
            this._paging.setPageSize(pageSize);
            provider.refresh();
            this.events.dispatchEvent('onPageSizeChanged', pageSize);
        });
    }

    public getRecordRange(): IDatasetControlRecordRange {
        const paging = this._paging;
        const recordCount = this._provider.getRecords().length;
        const total = this._getTotal();
        if (recordCount === 0) {
            return { first: 0, last: '0', total };
        }
        const pageEnd = paging.pageNumber * paging.pageSize;
        const first = (paging.pageNumber - 1) * paging.pageSize + 1;
        if (paging.totalResultCount === undefined) {
            return { first, last: paging.hasNextPage ? `${pageEnd}+` : `${pageEnd - paging.pageSize + recordCount}` };
        }
        if (paging.totalResultCount === TOTAL_OVER_LIMIT) {
            return { first, last: `${pageEnd}`, total };
        }
        return { first, last: `${Math.min(pageEnd, paging.totalResultCount)}`, total };
    }

    private _getTotal(): string | undefined {
        const { totalResultCount } = this._paging;
        if (totalResultCount === undefined) {
            return undefined;
        }
        return totalResultCount === TOTAL_OVER_LIMIT ? '5000+' : `${totalResultCount}`;
    }

    private get _provider(): IInternalDataProvider {
        return this._datasetControl.provider as IInternalDataProvider;
    }

    private get _paging() {
        return this._provider.getPaging();
    }
}
