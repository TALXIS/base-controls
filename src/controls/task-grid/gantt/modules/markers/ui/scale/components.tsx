import { ScaleBox } from "./box";
import type { MarkerChipDirection } from "./Scale";

/** What the marker's scale is handed. */
export interface IScaleRenderProps {
    className: string;
    /** The height of the time scale. */
    scaleHeight: number;
    /** The row the chip sits in, counted up from the scale's bottom. */
    row: number;
    /** The height of one row of chips. */
    rowHeight: number;
    direction: MarkerChipDirection;
    children?: React.ReactNode;
}

/** The replaceable pieces of the part of a column on the scale. */
export interface IScaleComponents {
    /** As tall as the scale, holding the chip in its row; defaults to `TaskGantt.Markers.Ui.Scale.Box`. */
    onRender: (props: IScaleRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IScaleComponents}. */
export const ScaleComponents: IScaleComponents = {
    onRender: props => <ScaleBox {...props} />,
};
