import { ScaleTooltip } from './adapters/scale-tooltip';
import { NonWorkingDaysUi } from './ui';

export const NonWorkingDaysNamespace = {
    /** Finds the shaded scale cell under the pointer and shows its day's descriptions. */
    ScaleTooltip,
    /** The non-working days module's parts as plain UI, with no runtime behind them. */
    Ui: NonWorkingDaysUi,
};

/** What the non-working days module draws, as adapters and as plain UI. */
export type INonWorkingDaysNamespace = typeof NonWorkingDaysNamespace;
