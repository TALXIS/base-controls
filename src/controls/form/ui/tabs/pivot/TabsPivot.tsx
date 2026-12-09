import { useMemo } from "react";
import { useTheme } from "@theme";
import type { IFormUiTabsRenderProps } from "../components";
import { getFormUiPivotStyles } from "./styles";
import { IFormUiPivotComponents, FormUiPivotComponents } from "./components";

export interface IFormUiPivotProps extends IFormUiTabsRenderProps {
    components?: Partial<IFormUiPivotComponents>;
}

/** The tab headers as a Fluent pivot, with the selected tab's content below. */
export const FormUiPivot = (props: IFormUiPivotProps) => {
    const components = { ...FormUiPivotComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getFormUiPivotStyles(theme), [theme]);

    return components.onRender({
        className: styles.pivotContainer,
        children: <>
            {components.onRenderHeaders({ className: styles.pivot, tabs: props.tabs, selectedTabId: props.selectedTabId, onSelect: props.onSelect })}
            {components.onRenderContent({ className: styles.content, children: props.children })}
        </>,
    });
};
