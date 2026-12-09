import { Checkbox } from './checkbox';
import { HeaderCheckbox } from './header-checkbox';

export const RowSelectionUi = {
    /** A row's checkbox, with the `Checkbox` its slot draws. */
    Checkbox,
    /** The checkbox that selects every row, with the `Checkbox` its slot draws. */
    HeaderCheckbox,
};

/** What draws row selection, and nothing that knows which row. */
export type IRowSelectionUi = typeof RowSelectionUi;
