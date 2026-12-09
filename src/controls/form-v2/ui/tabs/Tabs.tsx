import * as React from "react";
import { TabsComponents, ITabsComponents, ITabsItem } from "./components";
import { getTabsStyles } from "./styles";
import { TabsPivot } from "./pivot";

export interface ITabsProps {
    /** The headers in the strip. */
    tabs: ITabsItem[];
    /** Fires when the user picks another tab. */
    onChange: (name: string) => void;
    /** Replacements for its slots. */
    components?: Partial<ITabsComponents>;
}

const TabsRoot = (props: ITabsProps) => {
    const components = { ...TabsComponents, ...props.components };
    const styles = React.useMemo(() => getTabsStyles(), []);
    return components.onRender({ tabs: props.tabs, onChange: props.onChange, className: styles.strip });
};

/** The strip of tab headers. */
export const Tabs = Object.assign(TabsRoot, {
    Pivot: TabsPivot,
});
