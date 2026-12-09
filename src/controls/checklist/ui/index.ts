import { CompletionCheckbox } from './completion-checkbox';
import { NameCell } from './name-cell';

/** Every part of the checklist as plain UI, with no grid behind it. */
export const ChecklistUi = {
    /** The round check an item is ticked off with, with the pieces its slots draw. */
    CompletionCheckbox,
    /** An item's name, struck through once finished, with the `Box` its slot draws. */
    NameCell,
};

/** The checklist's parts as plain UI, with no grid behind them. */
export type IChecklistUi = typeof ChecklistUi;
