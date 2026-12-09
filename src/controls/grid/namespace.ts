import { GridRoot } from './Grid';
import { ClientSideGrid } from './client-side-grid';
import { ServerSideGrid } from './server-side-grid';
import { CellRenderer } from './adapters/cell/renderer';
import { EmptyRenderer } from './adapters/cell/empty-renderer';
import { FieldRenderer } from './adapters/cell/field-renderer';
import { CellRoot } from './adapters/cell/root';
import { CellThemeAdapter } from './adapters/cell/theme';
import { CellContainer } from './adapters/cell/container';
import { CellLoading } from './adapters/cell/loading';
import { FieldError } from './adapters/cell/field-error';
import { LockIcon } from './adapters/cell/lock-icon';
import { CellControl } from './adapters/cell/control';
import { ColumnControl } from './adapters/cell/column-control';
import { CellCommands } from './adapters/cell/commands';
import { ResizeGrip } from './adapters/cell/resize-grip';
import { CellField } from './adapters/cell/field';
import { NestedRoot } from './adapters/cell/nested-root';
import { LegacyNestedControl } from './adapters/cell/legacy-nested-control';
import { HeaderRenderer } from './adapters/column-header/renderer';
import { HeaderRoot } from './adapters/column-header/root';
import { HeaderThemeAdapter } from './adapters/column-header/theme';
import { HeaderContainer } from './adapters/column-header/container';
import { HeaderPrefix } from './adapters/column-header/prefix';
import { HeaderContent } from './adapters/column-header/content';
import { HeaderLabel } from './adapters/column-header/label';
import { RequiredMarker } from './adapters/column-header/required-marker';
import { HeaderSuffix } from './adapters/column-header/suffix';
import { HeaderMenu } from './adapters/column-header/menu';
import { EmptyStateAdapter } from './adapters/overlay/empty-state';
import { RowLoading } from './adapters/row/loading';
import { RowError } from './adapters/row/error';
import { SurfacesAdapter } from './adapters/surfaces';
import { ValueRenderer } from './adapters/value-renderer';
import { Aggregation } from './modules/aggregation/namespace';
import { EditingNamespace } from './modules/editing/namespace';
import { FilteringNamespace } from './modules/filtering/namespace';
import { Grouping } from './modules/grouping/namespace';
import { RowSelectionNamespace } from './modules/row-selection/namespace';
import { SortingNamespace } from './modules/sorting/namespace';
import { GridUi } from './ui';

/** The grid around the provider of its `DatasetControl`, with the parts it is drawn from. */
export const Grid = Object.assign(GridRoot, {
    /** A `Grid` that holds every row at once. */
    ClientSide: ClientSideGrid,
    /** A `Grid` that reads a level at a time, through AG Grid Enterprise's server-side row model. */
    ServerSide: ServerSideGrid,
    /** Everything a cell is drawn from. */
    Cell: {
        /** The grid's cell; wrap it in `Field` to bind it to a record's column. */
        Renderer: CellRenderer,
        /** A cell with nothing drawn in it, for a column that holds no value. */
        EmptyRenderer,
        /** The cell of a record's column: bound to the field, and drawing what that field holds. */
        FieldRenderer,
        /** What makes everything inside it one cell. */
        Root: CellRoot,
        /** What a cell and everything drawn in it is drawn in. */
        Theme: CellThemeAdapter,
        /** The element and surface a cell's content is drawn on. */
        Container: CellContainer,
        /** What stands in for the content it wraps while the cell waits. */
        Loading: CellLoading,
        /** What the cell says when the record refuses the value. */
        FieldError,
        /** What says the cell is locked for its record; nothing without the editing module. */
        LockIcon,
        /** The room the value is drawn in; whatever is inside it keeps the cell's layout. */
        Control: CellControl,
        /** Decides what the column draws for the cell's value, and draws it. */
        ColumnControl,
        /** What the cell offers to do. */
        Commands: CellCommands,
        /** What a row is dragged taller by, around the cell that is dragged. */
        ResizeGrip,
        /** What binds everything drawn inside it to one record's column. */
        Field: CellField,
        /** A root of its own so its handlers answer a key before the grid does. */
        NestedRoot,
        /** What draws a column that named a control of its own. */
        LegacyNestedControl,
    },
    /** Everything a column header is drawn from. */
    ColumnHeader: {
        /** A column's header, with what the grid's own parts add to it: `colDef.headerComponent`. */
        Renderer: HeaderRenderer,
        /** What makes everything inside it one column's header. */
        Root: HeaderRoot,
        /** What the header and everything in it is drawn in. */
        Theme: HeaderThemeAdapter,
        /** The element the header is drawn in. */
        Container: HeaderContainer,
        /** What the modules draw before what names the column. */
        Prefix: HeaderPrefix,
        /** What the header says the column is, drawn in. */
        Content: HeaderContent,
        /** What the column is called. */
        Label: HeaderLabel,
        /** What says the column asks for a value. */
        RequiredMarker,
        /** What is drawn after the name, the lock icon included. */
        Suffix: HeaderSuffix,
        /** What the header opens over the grid. */
        Menu: HeaderMenu,
    },
    /** What the grid draws over its rows. */
    Overlay: {
        /** What the grid shows while it has no rows, its parts set through `components.overlays.emptyState`. */
        EmptyState: EmptyStateAdapter,
    },
    /** What the grid draws across a whole row. */
    Row: {
        /** What a row shows while its records load, its parts set through `components.rows.loading`. */
        Loading: RowLoading,
        /** A row standing in for records that failed, its parts set through `components.rows.error`. */
        Error: RowError,
    },
    /** What the modules draw over the grid; the grid draws it itself. */
    Surfaces: SurfacesAdapter,
    /** A record's value in a cell, drawn by its column's data type. */
    ValueRenderer,
    /** The totals of the aggregation module. */
    Aggregation,
    /** The cells and save status of the editing module. */
    Editing: EditingNamespace,
    /** The filter callout of the filtering module. */
    Filtering: FilteringNamespace,
    /** The group cells and headers of the grouping module. */
    Grouping,
    /** The checkboxes of the row selection module. */
    RowSelection: RowSelectionNamespace,
    /** The header icon of the sorting module. */
    Sorting: SortingNamespace,
    /** The parts as plain UI, with no grid behind them. */
    Ui: GridUi,
});

/** The parts a grid is drawn from, attached to the grid itself. */
export type IGridParts = Omit<typeof Grid, keyof typeof GridRoot>;

/** The grid, with the parts it is drawn from. */
export type IGridNamespace = typeof Grid;
