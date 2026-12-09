import { Cell } from './adapters/cell';
import { CellEditor } from './adapters/cell-editor';
import { ColumnHeader } from './adapters/column-header';
import { FilterCallout } from './adapters/filter-callout';
import { LookupManyUi } from './ui';

export const LookupManyNamespace = {
    /** A lookup-many cell with its records on one line and the rest in a hoverable `+N`. */
    Cell,
    /** A lookup-many cell being edited in a picker popped out over the cell. */
    CellEditor,
    /** A lookup-many column's header with the module's filter callout. */
    ColumnHeader,
    /** A lookup-many column's filter callout, writing the condition into the tasks' filter. */
    FilterCallout,
    /** The lookup-many module's parts as plain UI, with no runtime behind them. */
    Ui: LookupManyUi,
};

/** What the lookup-many module draws, as adapters and as plain UI. */
export type ILookupManyNamespace = typeof LookupManyNamespace;
