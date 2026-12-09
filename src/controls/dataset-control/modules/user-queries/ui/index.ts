import { ManageViewsPanel } from './manage-views-panel';

export const UserQueriesUi = {
    /** The panel the user's views are managed in, with the pieces its slots draw. */
    ManageViewsPanel,
};

/** The user queries' UI as plain components, with no control behind them. */
export type IUserQueriesUi = typeof UserQueriesUi;
