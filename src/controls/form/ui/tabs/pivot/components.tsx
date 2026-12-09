import { PivotHeaders } from "./headers";
import type { ITabsItem } from "../components";

/** What the pivot's headers are handed. */
export interface IPivotHeadersRenderProps {
    className: string;
    tabs: ITabsItem[];
    selectedTabId: string;
    onSelect: (tabId: string) => void;
}

/** The replaceable pieces of the pivot. */
export interface ITabsPivotComponents {
    /** What the headers and the selected tab's content are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The strip of headers; defaults to `Form.Ui.Tabs.Pivot.Headers`. */
    onRenderHeaders: (props: IPivotHeadersRenderProps) => JSX.Element | null;
    /** What the selected tab's content is drawn in. */
    onRenderContent: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link ITabsPivotComponents}. */
export const TabsPivotComponents: ITabsPivotComponents = {
    onRender: props => <div {...props} />,
    onRenderContent: props => <div {...props} />,
    onRenderHeaders: props => <PivotHeaders {...props} />,
};
