import { SplitGroup } from "./group";
import { SplitPane } from "./pane";
import { SplitHandle } from "./handle";

/** What holds both panes is handed. */
export interface ISplitRenderProps {
    className: string;
    children: React.ReactNode;
    /** Reports the Gantt's share of the width in percent as the user drags. */
    onResize: (ganttSize: number) => void;
}

/** What a pane is handed. */
export interface ISplitPaneRenderProps {
    className: string;
    pane: 'grid' | 'gantt';
    /** Its share of the width in percent at mount. */
    defaultSize: number;
    children: React.ReactNode;
}

/** What the handle between the panes is handed. */
export interface ISplitHandleRenderProps {
    className: string;
}

/** The replaceable pieces of the split between the grid and the Gantt. */
export interface ISplitComponents {
    /** Holds both panes and the handle between them; defaults to `TaskGantt.Ui.Split.Group`. */
    onRender: (props: ISplitRenderProps) => JSX.Element | null;
    /** The grid's pane, then the Gantt's; defaults to `TaskGantt.Ui.Split.Pane`. */
    onRenderPane: (props: ISplitPaneRenderProps) => JSX.Element | null;
    /** Defaults to `TaskGantt.Ui.Split.Handle`. */
    onRenderHandle: (props: ISplitHandleRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ISplitComponents}. */
export const SplitComponents: ISplitComponents = {
    onRender: props => <SplitGroup {...props} />,
    onRenderPane: props => <SplitPane {...props} />,
    onRenderHandle: props => <SplitHandle {...props} />,
};
