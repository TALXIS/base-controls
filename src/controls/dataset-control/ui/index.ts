import { Container } from './container';
import { Skeleton } from './skeleton';
import { Header } from './header';
import { Body } from './body';
import { Footer } from './footer';
import { ViewSwitcher } from './view-switcher';
import { QuickFind } from './quick-find';
import { Pagination } from './pagination';
import { PageSizeSwitcher } from './page-size-switcher';
import { EmptyState } from './empty-state';
import { ColumnsPanel } from './edit-columns/panel';
import { ColumnsSelector } from './edit-columns/selector';
import { ScopeSelector } from './edit-columns/scope-selector';
import { ColumnSelector } from './edit-columns/column-selector';
import { ColumnList } from './edit-columns/column-list';

export type { IDatasetControlHeader } from './header';
export type { IEditColumnsListColumn } from './edit-columns/column-list';

export const DatasetControlUi = {
    /** The control's outer box. */
    Container,
    /** The placeholder shown while the control loads, with the `Shimmer` its slot draws. */
    Skeleton,
    /** The row above the records, with its regions, its `Button` and its `Item` boxes. */
    Header,
    /** What fills the height the header and footer leave. */
    Body,
    /** The row below the records, with its regions. */
    Footer,
    /** The button that lists the views. */
    ViewSwitcher,
    /** The search field, with the pieces its slots draw. */
    QuickFind,
    /** The page buttons, with the pieces its slots draw. */
    Pagination,
    /** The record range and the page size menu. */
    PageSizeSwitcher,
    /** The empty state, with the pieces its slots draw. */
    EmptyState,
    /** The column editor's pieces. */
    EditColumns: {
        /** The panel the column editor sits in. */
        Panel: ColumnsPanel,
        /** The select the column editor's pickers are built on. */
        Selector: ColumnsSelector,
        /** The picker of the entity columns are added from. */
        ScopeSelector,
        /** The picker of the column to add. */
        ColumnSelector,
        /** The list of chosen columns, reordered by dragging. */
        ColumnList,
    },
};

/** The dataset control's parts as plain UI, with no control behind them. */
export type IDatasetControlUi = typeof DatasetControlUi;
