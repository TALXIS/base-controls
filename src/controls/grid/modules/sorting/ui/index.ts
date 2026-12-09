import { Icon } from './icon';

export const SortingUi = {
    /** The icon a sorted column shows in its header. */
    Icon,
};

/** What draws sorting, and nothing that knows which column. */
export type ISortingUi = typeof SortingUi;
