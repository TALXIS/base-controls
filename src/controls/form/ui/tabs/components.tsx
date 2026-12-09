import { TabsPivot } from "./pivot";

/** One header in the strip. */
export interface ITabsItem {
    id: string;
    label: string;
}

/** What the tab strip is handed. */
export interface ITabsRenderProps {
    tabs: ITabsItem[];
    selectedTabId: string;
    /** The selected tab's content. */
    children?: React.ReactNode;
    onSelect: (tabId: string) => void;
}

/** The replaceable pieces of the tabs. */
export interface ITabsComponents {
    /** The headers and the selected tab's content; defaults to `Form.Ui.Tabs.Pivot`. */
    onRender: (props: ITabsRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ITabsComponents}. */
export const TabsComponents: ITabsComponents = {
    onRender: props => <TabsPivot {...props} />,
};
