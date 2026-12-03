import { DirectionalHint } from "@fluentui/react";
import { Callout, IUiCalloutRenderProps, toCalloutTarget } from "@ui";

/** What the highlighted row is handed, placed relative to the chart. */
export interface ITaskDrawingUiPreviewRowRenderProps {
    className: string;
    top: number;
    height: number;
    children?: React.ReactNode;
}

/** What the span drawn so far is handed, placed relative to the chart. */
export interface ITaskDrawingUiPreviewSpanRenderProps {
    className: string;
    left: number;
    width: number;
    height: number;
}

/** What the callout's text is handed. */
export interface ITaskDrawingUiPreviewTextRenderProps {
    className: string;
    text: string;
}

/** The replaceable pieces of the preview of a task being drawn. */
export interface ITaskDrawingUiPreviewComponents {
    /** Highlights the row the task goes above and holds the span. */
    onRenderRow: (props: ITaskDrawingUiPreviewRowRenderProps) => JSX.Element | null;
    onRenderSpan: (props: ITaskDrawingUiPreviewSpanRenderProps) => JSX.Element | null;
    onRenderCallout: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** What the callout says. */
    onRenderText: (props: ITaskDrawingUiPreviewTextRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ITaskDrawingUiPreviewComponents}. */
export const TaskDrawingUiPreviewComponents: ITaskDrawingUiPreviewComponents = {
    onRenderRow: props => <div className={props.className} style={{ top: props.top, height: props.height }}>{props.children}</div>,
    onRenderSpan: props => <div className={props.className} style={{ left: props.left, width: props.width, height: props.height }} />,
    onRenderCallout: props => <Callout target={toCalloutTarget(props.anchor)} className={props.className} directionalHint={DirectionalHint.bottomLeftEdge} isBeakVisible={false} gapSpace={8} onDismiss={() => props.onDismiss?.()}>{props.children}</Callout>,
    onRenderText: props => <div className={props.className}>{props.text}</div>,
};
