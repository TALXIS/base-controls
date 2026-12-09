import { Pivot, PivotItem } from "@fluentui/react";
import type { ITabsRenderProps } from "../components";

/** A Fluent pivot of the headers, overflowing into a menu. */
export const TabsPivot = (props: ITabsRenderProps) => <Pivot
    headersOnly
    overflowBehavior='menu'
    selectedKey={props.tabs.find(tab => tab.active)?.name ?? null}
    styles={{ root: props.className }}
    onLinkClick={item => item?.props.itemKey && props.onChange(item.props.itemKey)}>
    {props.tabs.map(tab => <PivotItem key={tab.name} itemKey={tab.name} headerText={tab.label} headerButtonProps={{ 'data-id': `tab-header-${tab.name}` }} />)}
</Pivot>;
