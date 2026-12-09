import { ExpandCollapse } from './expand-collapse';
import { Toggle } from './toggle';
import { Count } from './count';
import { Icon } from './icon';

export const GroupingUi = {
    /** What opens and closes the groups a level at a time, with the `Button` its slot draws. */
    ExpandCollapse,
    /** What opens and closes one group, with the `Button` its slot draws. */
    Toggle,
    /** How many records a group holds, with the `Text` its slot draws. */
    Count,
    /** The icon a grouped column shows in its header. */
    Icon,
};

/** What draws grouping, and nothing that knows which groups. */
export type IGroupingUi = typeof GroupingUi;
