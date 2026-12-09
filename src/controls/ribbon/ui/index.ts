import { CommandBar } from './command-bar';
import { Shimmer } from './shimmer';

/** The ribbon as plain UI, with no runtime behind it. */
export const RibbonUi = {
    /** The command bar the commands are drawn in, with the `Commands` its slot draws. */
    CommandBar,
    /** The placeholder shown until the first load finishes, with the `Bar` its slot draws. */
    Shimmer,
};

/** The ribbon as plain UI, with no runtime behind it. */
export type IRibbonUi = typeof RibbonUi;
