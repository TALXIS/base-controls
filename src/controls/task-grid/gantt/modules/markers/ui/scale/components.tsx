import type { MarkerChipDirection } from "./MarkerUiScale";

/** What the marker's scale is handed. */
export interface IMarkerUiScaleRenderProps {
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
export interface IMarkerUiScaleComponents {
    /** As tall as the scale, holding the chip in its row. */
    onRender: (props: IMarkerUiScaleRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IMarkerUiScaleComponents}. */
export const MarkerUiScaleComponents: IMarkerUiScaleComponents = {
    onRender: props => <div className={props.className} style={{ height: props.scaleHeight, paddingBottom: props.row * props.rowHeight }}>{props.children}</div>,
};
