import { useTheme } from "@theme";
import { ReactNode, useMemo } from "react";

import { GridGanttUiSplitComponents, IGridGanttUiSplitComponents } from "./components";
import { getGridGanttUiSplitStyles } from "./styles";

export interface IGridGanttUiSplitProps {
    grid: ReactNode;
    gantt: ReactNode;
    /** The Gantt's share of the width in percent, read once at mount. */
    ganttSize: number;
    onGanttSizeChanged: (size: number) => void;
    components?: Partial<IGridGanttUiSplitComponents>;
}

/** Two panes side by side, the grid's and the Gantt's, resizable between them. */
export const GridGanttUiSplit = (props: IGridGanttUiSplitProps) => {
    const components = { ...GridGanttUiSplitComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getGridGanttUiSplitStyles(theme), [theme]);

    return components.onRender({
        className: styles.root,
        onResize: props.onGanttSizeChanged,
        children: <>
            {components.onRenderPane({ className: styles.grid, pane: 'grid', defaultSize: 100 - props.ganttSize, children: props.grid })}
            {components.onRenderHandle({ className: styles.handle })}
            {components.onRenderPane({ className: styles.gantt, pane: 'gantt', defaultSize: props.ganttSize, children: props.gantt })}
        </>,
    });
};
