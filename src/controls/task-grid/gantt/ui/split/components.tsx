import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";

/** What holds both panes is handed. */
export interface IGridGanttUiSplitRenderProps {
    className: string;
    children: React.ReactNode;
    /** Reports the Gantt's share of the width in percent as the user drags. */
    onResize: (ganttSize: number) => void;
}

/** What a pane is handed. */
export interface IGridGanttUiSplitPaneRenderProps {
    className: string;
    pane: 'grid' | 'gantt';
    /** Its share of the width in percent at mount. */
    defaultSize: number;
    children: React.ReactNode;
}

/** What the handle between the panes is handed. */
export interface IGridGanttUiSplitHandleRenderProps {
    className: string;
}

/** The replaceable pieces of the split between the grid and the Gantt. */
export interface IGridGanttUiSplitComponents {
    /** Holds both panes and the handle between them. */
    onRender: (props: IGridGanttUiSplitRenderProps) => JSX.Element | null;
    /** The grid's pane, then the Gantt's. */
    onRenderPane: (props: IGridGanttUiSplitPaneRenderProps) => JSX.Element | null;
    onRenderHandle: (props: IGridGanttUiSplitHandleRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IGridGanttUiSplitComponents}. */
export const GridGanttUiSplitComponents: IGridGanttUiSplitComponents = {
    onRender: props => <PanelGroup direction="horizontal" className={props.className} onLayout={sizes => props.onResize(sizes[1])}>{props.children}</PanelGroup>,
    onRenderPane: props => <Panel className={props.className} defaultSize={props.defaultSize} minSize={0}>{props.children}</Panel>,
    onRenderHandle: props => <PanelResizeHandle className={props.className} />,
};
