import { TabsPivot } from "./pivot";

/** One header in the strip. */
export interface ITabsItem {
    name: string;
    label: string;
    /** The tab whose content is shown. */
    active?: boolean;
}

/** What the strip of headers is drawn from. */
export interface ITabsRenderProps {
    tabs: ITabsItem[];
    /** Fires when the user picks another tab. */
    onChange: (name: string) => void;
    className?: string;
}

/** The replaceable pieces of the tabs. */
export interface ITabsComponents {
    /** The strip of headers; defaults to `FormV2.Ui.Tabs.Pivot`. */
    onRender: (props: ITabsRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ITabsComponents}. */
export const TabsComponents: ITabsComponents = {
    onRender: props => <TabsPivot {...props} />,
};
