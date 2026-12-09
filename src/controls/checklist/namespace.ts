import { ChecklistRoot } from './Checklist';
import { CompletionCell } from './adapters/completion-cell';
import { NameCell } from './adapters/name-cell';
import { ChecklistUi } from './ui';

/** A checklist over the provider's records, with the parts it is drawn from. */
export const Checklist = Object.assign(ChecklistRoot, {
    /** The cell an item is ticked off in. */
    CompletionCell,
    /** The cell of an item's name, struck through once the item is finished. */
    NameCell,
    /** The checklist's parts as plain UI, with no grid behind them. */
    Ui: ChecklistUi,
});

/** The parts of the checklist, attached to the checklist itself. */
export type IChecklistParts = Omit<typeof Checklist, keyof typeof ChecklistRoot>;

/** A grid over the provider's records as a checklist, with its parts. */
export type IChecklistNamespace = typeof Checklist;
