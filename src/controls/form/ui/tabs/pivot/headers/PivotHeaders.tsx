import { Pivot, PivotItem } from "@fluentui/react";
import type { IPivotHeadersRenderProps } from "../components";

/** A Fluent pivot of the headers, overflowing into a menu. */
export const PivotHeaders = (props: IPivotHeadersRenderProps) => <Pivot
    headersOnly
    overflowBehavior='menu'
    selectedKey={props.selectedTabId}
    className={props.className}
    onLinkClick={item => item?.props.itemKey && props.onSelect(item.props.itemKey)}>
    {props.tabs.map(tab => <PivotItem key={tab.id} itemKey={tab.id} headerText={tab.label} headerButtonProps={{ 'data-id': `tab-header-${tab.id}` }} />)}
</Pivot>;
