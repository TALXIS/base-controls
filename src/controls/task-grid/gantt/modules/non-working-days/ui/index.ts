import { Tooltip } from './tooltip';

export const NonWorkingDaysUi = {
    /** The descriptions of the non-working days, one per line, with the `Popup` and `Description` its slots draw. */
    Tooltip,
};

/** What the non-working days module draws, with no runtime behind it. */
export type INonWorkingDaysUi = typeof NonWorkingDaysUi;
