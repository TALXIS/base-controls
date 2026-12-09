import { useMemo } from "react";
import { useTheme } from "@theme";
import type { ITabsRenderProps } from "../components";
import { getTabsPivotStyles } from "./styles";
import { ITabsPivotComponents, TabsPivotComponents } from "./components";
import { PivotHeaders } from "./headers";

export interface ITabsPivotProps extends ITabsRenderProps {
    components?: Partial<ITabsPivotComponents>;
}

const TabsPivotRoot = (props: ITabsPivotProps) => {
    const components = { ...TabsPivotComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getTabsPivotStyles(theme), [theme]);

    return components.onRender({
        className: styles.pivotContainer,
        children: <>
            {components.onRenderHeaders({ className: styles.pivot, tabs: props.tabs, selectedTabId: props.selectedTabId, onSelect: props.onSelect })}
            {components.onRenderContent({ className: styles.content, children: props.children })}
        </>,
    });
};

/** The tab headers as a Fluent pivot, with the selected tab's content below. */
export const TabsPivot = Object.assign(TabsPivotRoot, {
    /** The strip of headers. */
    Headers: PivotHeaders,
});
