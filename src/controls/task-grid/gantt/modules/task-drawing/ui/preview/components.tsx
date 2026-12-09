import type { IUiCalloutRenderProps } from "@ui";
import { PreviewRow } from "./row";
import { PreviewSpan } from "./span";
import { PreviewCallout } from "./callout";
import { PreviewText } from "./text";

/** What the highlighted row is handed, placed relative to the chart. */
export interface IPreviewRowRenderProps {
    className: string;
    top: number;
    height: number;
    children?: React.ReactNode;
}

/** What the span drawn so far is handed, placed relative to the chart. */
export interface IPreviewSpanRenderProps {
    className: string;
    left: number;
    width: number;
    height: number;
}

/** What the callout's text is handed. */
export interface IPreviewTextRenderProps {
    className: string;
    text: string;
}

/** The replaceable pieces of the preview of a task being drawn. */
export interface IPreviewComponents {
    /** Highlights the row the task goes above and holds the span; defaults to `TaskGantt.TaskDrawing.Ui.Preview.Row`. */
    onRenderRow: (props: IPreviewRowRenderProps) => JSX.Element | null;
    /** Defaults to `TaskGantt.TaskDrawing.Ui.Preview.Span`. */
    onRenderSpan: (props: IPreviewSpanRenderProps) => JSX.Element | null;
    /** Defaults to `TaskGantt.TaskDrawing.Ui.Preview.Callout`. */
    onRenderCallout: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** What the callout says; defaults to `TaskGantt.TaskDrawing.Ui.Preview.Text`. */
    onRenderText: (props: IPreviewTextRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IPreviewComponents}. */
export const PreviewComponents: IPreviewComponents = {
    onRenderRow: props => <PreviewRow {...props} />,
    onRenderSpan: props => <PreviewSpan {...props} />,
    onRenderCallout: props => <PreviewCallout {...props} />,
    onRenderText: props => <PreviewText {...props} />,
};
