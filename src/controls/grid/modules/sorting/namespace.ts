import { SortingUi } from './ui';

export const SortingNamespace = {
    /** The sorting module's parts as plain UI, with no grid behind them. */
    Ui: SortingUi,
};

/** What the sorting module draws. */
export type ISortingNamespace = typeof SortingNamespace;
