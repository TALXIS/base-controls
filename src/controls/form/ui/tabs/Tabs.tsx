import * as React from "react";
import { TabsComponents, type ITabsComponents } from "./components";
import { TabsPivot } from "./pivot";

export type TabLikeChild = React.ReactElement<{ id: string; label?: string; }>;

export interface ITabsProps {
    expandedTab: string;
    onTabChange: (tabId: string) => void;
    children?: TabLikeChild | TabLikeChild[];
    components?: Partial<ITabsComponents>;
}

const TabsRoot = (props: ITabsProps) => {
    const components = { ...TabsComponents, ...props.components };
    const children = React.Children.toArray(props.children).filter(child => React.isValidElement(child)) as TabLikeChild[];
    const missingId = children.find(child => !child.props.id);
    if (missingId) {
        throw new Error("Tab child is missing required 'id' prop");
    }
    return components.onRender({
        tabs: children.map(child => ({ id: child.props.id, label: child.props.label || child.props.id })),
        selectedTabId: props.expandedTab,
        children: children.find(child => child.props.id === props.expandedTab),
        onSelect: props.onTabChange,
    });
};

export const Tabs = Object.assign(TabsRoot, {
    /** The headers as a Fluent pivot, with the expanded tab's content below. */
    Pivot: TabsPivot,
});
