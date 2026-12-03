import * as React from "react";
import { FormUiTabComponents, type IFormUiTabsComponents } from "./components";

export type TabLikeChild = React.ReactElement<{ id: string; label?: string; }>;

export interface IFormTabsProps {
    expandedTab: string;
    onTabChange: (tabId: string) => void;
    children?: TabLikeChild | TabLikeChild[];
    components?: Partial<IFormUiTabsComponents>;
}

export const FormUiTabs = (props: IFormTabsProps) => {
    const components = { ...FormUiTabComponents, ...props.components };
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
