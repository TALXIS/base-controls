import { Cell } from './adapters/cell';
import { Checkbox } from './adapters/checkbox';
import { Header } from './adapters/header';
import { RowSelectionUi } from './ui';

export const RowSelectionNamespace = {
    /** The row's checkbox. */
    Cell,
    /** The checkbox that selects the cell's record. */
    Checkbox,
    /** The header of the column the checkboxes live in: what selects every record, and clears them. */
    Header,
    /** The row selection module's parts as plain UI, with no grid behind them. */
    Ui: RowSelectionUi,
};

/** What the row selection module draws, as adapters and as plain UI. */
export type IRowSelectionNamespace = typeof RowSelectionNamespace;
