import { UserQueriesRoot } from './UserQueriesRoot';
import { ManageViews } from './adapters/manage-views';
import { ManageViewsRibbon } from './adapters/manage-views-ribbon';
import { UserQueriesUi } from './ui';

/** The Manage views panel the module's command opens; goes inside `DatasetControl.ViewSwitcher`. */
export const UserQueriesNamespace = Object.assign(UserQueriesRoot, {
    /** The user's views as an editable, sortable and filterable DatasetControl. */
    ManageViews,
    /** The ribbon of `ManageViews`: Save, and Delete for the selected views. */
    ManageViewsRibbon,
    /** The user queries' UI as plain components, with no control behind them. */
    Ui: UserQueriesUi,
});

/** The parts of the user queries, attached to their Manage views panel. */
export type IUserQueriesParts = Omit<typeof UserQueriesNamespace, keyof typeof UserQueriesRoot>;

/** The Manage views panel the module's command opens, with its parts. */
export type IUserQueriesNamespace = typeof UserQueriesNamespace;
