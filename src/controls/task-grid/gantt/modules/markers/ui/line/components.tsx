import { LineStroke } from "./stroke";
import type { MarkerLineStyle } from "./Line";

/** What a marker's line is handed. */
export interface ILineRenderProps {
    className: string;
    /** The colour its chip is filled with. */
    color: string;
    lineStyle: MarkerLineStyle;
}

/** The replaceable pieces of a marker's line. */
export interface ILineComponents {
    /** The line itself, down the whole timeline; defaults to `TaskGantt.Markers.Ui.Line.Stroke`. */
    onRender: (props: ILineRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ILineComponents}. */
export const LineComponents: ILineComponents = {
    onRender: props => <LineStroke {...props} />,
};
