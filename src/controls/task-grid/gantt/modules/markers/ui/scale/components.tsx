/** What the marker's scale is handed. */
export interface IMarkerUiScaleRenderProps {
    className: string;
    /** The height of the time scale. */
    scaleHeight: number;
    children?: React.ReactNode;
}

/** The replaceable pieces of the part of a column on the scale. */
export interface IMarkerUiScaleComponents {
    /** As tall as the scale, holding the chip at its bottom. */
    onRender: (props: IMarkerUiScaleRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IMarkerUiScaleComponents}. */
export const MarkerUiScaleComponents: IMarkerUiScaleComponents = {
    onRender: props => <div className={props.className} style={{ height: props.scaleHeight }}>{props.children}</div>,
};
