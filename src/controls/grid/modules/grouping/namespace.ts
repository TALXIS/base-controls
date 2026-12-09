import { Cell } from './adapters/cell';
import { Count } from './adapters/count';
import { ExpansionHeader } from './adapters/expansion-header';
import { GroupingUi } from './ui';

export const Grouping = {
    /** What a group row draws in its grouped column: its value and its chevron. */
    Cell,
    /** How many records the group holds, after what it is grouped by. */
    Count,
    /** Opens and closes the groups a level at a time. */
    ExpansionHeader,
    /** The grouping module's parts as plain UI, with no grid behind them. */
    Ui: GroupingUi,
};

/** What the grouping module draws, as adapters and as plain UI. */
export type IGroupingNamespace = typeof Grouping;
