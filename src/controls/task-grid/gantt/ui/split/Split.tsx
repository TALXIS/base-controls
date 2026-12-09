import { useTheme } from "@theme";
import { ReactNode, useMemo } from "react";

import { SplitComponents, ISplitComponents } from "./components";
import { getSplitStyles } from "./styles";
import { SplitGroup } from "./group";
import { SplitPane } from "./pane";
import { SplitHandle } from "./handle";

export interface ISplitProps {
    grid: ReactNode;
    gantt: ReactNode;
    /** The Gantt's share of the width in percent, read once at mount. */
    ganttSize: number;
    onGanttSizeChanged: (size: number) => void;
    components?: Partial<ISplitComponents>;
}

const SplitRoot = (props: ISplitProps) => {
    const components = { ...SplitComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getSplitStyles(theme), [theme]);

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

/** Two panes side by side, the grid's and the Gantt's, resizable between them. */
export const Split = Object.assign(SplitRoot, {
    /** A horizontal react-resizable-panels group reporting the Gantt's share. */
    Group: SplitGroup,
    /** A react-resizable-panels panel that can shrink to nothing. */
    Pane: SplitPane,
    /** A react-resizable-panels resize handle. */
    Handle: SplitHandle,
});
