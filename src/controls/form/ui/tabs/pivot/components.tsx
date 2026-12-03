import { Pivot, PivotItem } from "@fluentui/react";
import type { IFormUiTabsItem } from "../components";

/** What the pivot's headers are handed. */
export interface IFormUiPivotHeadersRenderProps {
    className: string;
    tabs: IFormUiTabsItem[];
    selectedTabId: string;
    onSelect: (tabId: string) => void;
}

/** The replaceable pieces of the pivot. */
export interface IFormUiPivotComponents {
    /** What the headers and the selected tab's content are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The strip of headers. */
    onRenderHeaders: (props: IFormUiPivotHeadersRenderProps) => JSX.Element | null;
    /** What the selected tab's content is drawn in. */
    onRenderContent: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IFormUiPivotComponents}. */
export const FormUiPivotComponents: IFormUiPivotComponents = {
    onRender: props => <div {...props} />,
    onRenderContent: props => <div {...props} />,
    onRenderHeaders: props => <Pivot
        headersOnly
        overflowBehavior='menu'
        selectedKey={props.selectedTabId}
        className={props.className}
        onLinkClick={item => item?.props.itemKey && props.onSelect(item.props.itemKey)}>
        {props.tabs.map(tab => <PivotItem key={tab.id} itemKey={tab.id} headerText={tab.label} headerButtonProps={{ 'data-id': `tab-header-${tab.id}` }} />)}
    </Pivot>,
};
