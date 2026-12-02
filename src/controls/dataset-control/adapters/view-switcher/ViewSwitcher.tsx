import { ReactNode } from "react";
import { ContextualMenuItemType, IContextualMenuItem } from "@fluentui/react";
import { useRerender } from "@core";
import { useLabels } from "@labels";
import { useDataProviderEvents } from "@data";
import { IDatasetControlView, IDatasetControlViewGroup } from "../../runtime";
import { DatasetControlUi } from "../../ui";
import { useDatasetControlInternal } from "../root";
import { useProvidePart } from "@controls/runtime-host";
import { VIEW_SWITCHER_LABELS } from "./labels";
import { DatasetControlViewSwitcher } from "../../runtime/parts/view-switcher/DatasetControlViewSwitcher";
import { IViewSwitcherComponents } from "./components";

/** Props for `DatasetControl.ViewSwitcher`. */
export interface IViewSwitcherProps {
    /** Replacements for the switcher's pieces. */
    components?: IViewSwitcherComponents;
    /** What adds to the switcher, such as `DatasetControl.UserQueries`. */
    children?: ReactNode;
    /** Offers Set as default for the open view when the store has `setDefaultView`; read once, at mount. */
    enableSetDefault?: boolean;
}

/** Switches the control between the views its `onLoad` returns, listed by their group. */
export const ViewSwitcher = (props: IViewSwitcherProps) => {
    const runtime = useDatasetControlInternal();
    const provider = useDataProviderEvents(['onLoading']);
    const viewSwitcher = useProvidePart(runtime, 'viewSwitcher', () => new DatasetControlViewSwitcher({ services: runtime.services, enableSetDefault: props.enableSetDefault }));
    const labels = useLabels(VIEW_SWITCHER_LABELS);
    const views = viewSwitcher.getViews();
    const currentView = viewSwitcher.getView();
    const { rerender } = useRerender();

    const getGroups = (): Map<string, { group: IDatasetControlViewGroup; views: IDatasetControlView[] }> => {
        const ungrouped: IDatasetControlViewGroup = { id: 'ungrouped', name: labels.get('viewSwitcher.ungroupedViewsHeader') };
        const groups = new Map<string, { group: IDatasetControlViewGroup; views: IDatasetControlView[] }>();
        for (const view of views) {
            const group = view.group ?? ungrouped;
            const entry = groups.get(group.id) ?? { group, views: [] };
            entry.views.push(view);
            groups.set(group.id, entry);
        }
        return groups;
    };

    const viewItems: IContextualMenuItem[] = [...getGroups().values()].flatMap(({ group, views: groupViews }, index) => [
        ...(index > 0 ? [{ key: `${group.id}-divider`, itemType: ContextualMenuItemType.Divider }] : []),
        { key: `${group.id}-header`, itemType: ContextualMenuItemType.Header, iconProps: { iconName: 'ViewList' }, text: group.name },
        ...groupViews.map(view => ({ key: view.id, text: view.name, secondaryText: view.default ? labels.get('viewSwitcher.default') : undefined, onClick: () => viewSwitcher.select(view.id) })),
    ]);
    if (currentView && viewSwitcher.isSetDefaultEnabled() && viewSwitcher.canSetDefault(currentView.id)) {
        viewItems.push(
            { key: 'setAsDefaultDivider', itemType: ContextualMenuItemType.Divider },
            { key: 'setAsDefault', text: labels.get('viewSwitcher.setAsDefault'), iconProps: { iconName: 'Pinned' }, onClick: () => void viewSwitcher.setDefault(currentView.id) },
        );
    }

    return <>
        <DatasetControlUi.ViewSwitcher
            text={currentView?.name ?? ''}
            items={viewSwitcher.getItems(viewItems)}
            selectedKey={currentView?.id}
            //the items are read as the menu opens, so what children added is in it
            onMenuClick={rerender}
            disabled={provider.isLoading()}
            components={props.components} />
        {props.children}
    </>;
};
