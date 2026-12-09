import { Callout } from './adapters/callout';
import { CalloutHost } from './adapters/callout-host';
import { DatasetColumnFiltering } from './adapters/dataset-column-filtering';
import { FilteringUi } from './ui';

export const FilteringNamespace = {
    /** The callout a column's filter is set in, wired to the provider it filters. */
    Callout,
    /** Shows the filter callout for whichever column this module says has one open. */
    CalloutHost,
    /** The condition editor of one column, bound to the provider's filtering. */
    DatasetColumnFiltering,
    /** The filtering module's parts as plain UI, with no grid behind them. */
    Ui: FilteringUi,
};

/** What the filtering module draws, as adapters and as plain UI. */
export type IFilteringNamespace = typeof FilteringNamespace;
