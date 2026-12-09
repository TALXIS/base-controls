import { useState } from "react";
import { useEventEmitter } from "@core";
import { useLabels } from "@labels";
import { useDatasetControl } from "../../adapters/root/context";
import type { IUserQueriesEvents } from "./UserQueries";
import { USER_QUERIES_LABELS } from "./labels";
import { IManageViewsPanelComponents } from "./ui/manage-views-panel";
import { IManageViewsComponents, ManageViews } from "./adapters/manage-views";
import { UserQueriesUi } from "./ui";

/** Replacements for the user queries' UI. */
export interface IUserQueriesComponents {
    manageViewsPanel?: Partial<IManageViewsPanelComponents>;
    /** What the panel holds: the control the views are listed in, and its grid. */
    manageViews?: IManageViewsComponents;
}

/** Props for `DatasetControl.UserQueries`. */
export interface IUserQueriesProps {
    components?: IUserQueriesComponents;
}

/** The Manage views panel the module's command opens; goes inside `DatasetControl.ViewSwitcher`. */
export const UserQueriesRoot = (props: IUserQueriesProps) => {
    const runtime = useDatasetControl();
    const userQueries = runtime.modules.find('userQueries');
    if (!userQueries) {
        throw new Error('DatasetControl.UserQueries needs the userQueries module.');
    }
    const [isManaging, setIsManaging] = useState(false);
    const labels = useLabels(USER_QUERIES_LABELS);

    useEventEmitter<IUserQueriesEvents>(userQueries.events, 'onManageRequested', () => setIsManaging(true));

    //the switcher lists the views as they were when the control loaded
    const close = async () => {
        setIsManaging(false);
        await runtime.reload();
    };

    if (!isManaging) {
        return null;
    }
    return <UserQueriesUi.ManageViewsPanel
        title={labels.get('userQueries.manageViews')}
        closeText={labels.get('userQueries.close')}
        onDismiss={close}
        components={props.components?.manageViewsPanel}>
        <ManageViews components={props.components?.manageViews} />
    </UserQueriesUi.ManageViewsPanel>;
};
