/** What the marker's track is handed. */
export interface IMarkerUiTrackRenderProps {
    className: string;
    /** The height of the time scale it starts under. */
    scaleHeight: number;
    children?: React.ReactNode;
}

/** The replaceable pieces of the track a marker's line runs in. */
export interface IMarkerUiTrackComponents {
    /** Runs from the scale's bottom edge to the bottom of the timeline. */
    onRender: (props: IMarkerUiTrackRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IMarkerUiTrackComponents}. */
export const MarkerUiTrackComponents: IMarkerUiTrackComponents = {
    onRender: props => <div className={props.className} style={{ top: props.scaleHeight }}>{props.children}</div>,
};
