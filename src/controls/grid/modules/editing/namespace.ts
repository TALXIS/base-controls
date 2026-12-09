import { CellEditor } from './adapters/cell/editor';
import { FieldEditor } from './adapters/cell/field-editor';
import { RecordLockIcon } from './adapters/record-lock-icon';
import { LockIndicatorCell } from './adapters/record-lock-indicator-cell';
import { RecordSaveIndicator } from './adapters/record-save-indicator';
import { SaveIndicatorCell } from './adapters/record-save-indicator-cell';
import { SaveSelectionCell } from './adapters/record-save-selection-cell';
import { EditingUi } from './ui';

export const EditingNamespace = {
    /** The cells the editing module draws its columns with. */
    Cell: {
        /** The cell while it is being edited: `colDef.cellEditor`. */
        Editor: CellEditor,
        /** The cell of a record's column while it is being edited. */
        FieldEditor,
    },
    /** The lock drawn for a record locked as a whole, or nothing. */
    RecordLockIcon,
    /** The cell a row says in that its record is locked as a whole. */
    RecordLockIndicatorCell: LockIndicatorCell,
    /** What happened to the cell's record the last time the grid saved it. */
    RecordSaveIndicator,
    /** The cell a row reports its save in, on a grid with no checkbox column. */
    RecordSaveIndicatorCell: SaveIndicatorCell,
    /** The row's checkbox, or the status of its last save. */
    RecordSaveSelectionCell: SaveSelectionCell,
    /** The editing module's parts as plain UI, with no grid behind them. */
    Ui: EditingUi,
};

/** What the editing module draws, as adapters and as plain UI. */
export type IEditingNamespace = typeof EditingNamespace;
