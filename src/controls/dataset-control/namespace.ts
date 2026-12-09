import { RuntimeHost } from '@controls/runtime-host';
import { DatasetControlRoot } from './DatasetControl';
import { Header } from './adapters/header';
import { Body } from './adapters/body';
import { Footer } from './adapters/footer';
import { ViewSwitcherAdapter } from './adapters/view-switcher/ViewSwitcherAdapter';
import { Ribbon } from './adapters/ribbon/Ribbon';
import { QuickFindAdapter } from './adapters/quick-find/QuickFindAdapter';
import { PaginationAdapter } from './adapters/pagination/PaginationAdapter';
import { PageSizeSwitcherAdapter } from './adapters/page-size-switcher/PageSizeSwitcherAdapter';
import { EmptyState } from './adapters/empty-state/EmptyState';
import { EditColumnsAdapter } from './adapters/edit-columns/EditColumnsAdapter';
import { SurfacesAdapter } from './adapters/surfaces';
import { UserQueriesNamespace } from './modules/user-queries/namespace';
import { DatasetControlUi } from './ui';

/** Loads the provider through `onLoad` and holds every part of the control. */
export const DatasetControl = Object.assign(DatasetControlRoot, {
    /** The row above the records; `Header.Start` and `Header.End` are its left and right regions. */
    Header,
    /** What fills the height the header and footer leave, holding what shows the records. */
    Body,
    /** The row below the records; `Footer.Start` and `Footer.End` are its left and right regions. */
    Footer,
    /** Switches between the views its `onLoad` returns. */
    ViewSwitcher: ViewSwitcherAdapter,
    /** The shared `Ribbon`, loaded again whenever the selected records change. */
    Ribbon,
    /** Searches the records. */
    QuickFind: QuickFindAdapter,
    /** Provides the control's `notifications` part and draws its messages, such as the provider's load error. */
    Notifications: RuntimeHost.NotificationBar,
    /** Moves between the pages. */
    Pagination: PaginationAdapter,
    /** Picks how many records a page holds, and shows which of them it shows. */
    PageSizeSwitcher: PageSizeSwitcherAdapter,
    /** The empty state in place of what shows the records while the provider has none. */
    EmptyState,
    /** The button that opens the column editor, and the editor itself. */
    EditColumns: EditColumnsAdapter,
    /** What the modules draw in the control; the control draws it itself. */
    Surfaces: SurfacesAdapter,
    /** Saving and managing the user's own views; goes inside `ViewSwitcher`, with the user queries module. */
    UserQueries: UserQueriesNamespace,
    /** The parts as plain UI, with no control behind them. */
    Ui: DatasetControlUi,
});

/** The parts of the control, attached to the control itself. */
export type IDatasetControlParts = Omit<typeof DatasetControl, keyof typeof DatasetControlRoot>;

/** Loads the provider through `onLoad`, holds every part inside it and draws what fails in their place. */
export type IDatasetControlNamespace = typeof DatasetControl;
