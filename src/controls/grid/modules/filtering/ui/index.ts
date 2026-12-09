import { Callout } from './callout';
import { Icon } from './icon';

export const FilteringUi = {
    /** The callout a column's filter is set in, with the pieces its slots draw. */
    Callout,
    /** The icon a filtered column shows in its header. */
    Icon,
};

/** What draws filtering, and nothing that knows which column. */
export type IFilteringUi = typeof FilteringUi;
