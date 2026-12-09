import { TrackBox } from "./box";
/** What the marker's track is handed. */
export interface ITrackRenderProps {
    className: string;
    /** The height of the time scale it starts under. */
    scaleHeight: number;
    children?: React.ReactNode;
}

/** The replaceable pieces of the track a marker's line runs in. */
export interface ITrackComponents {
    /** Runs from the scale's bottom edge to the bottom of the timeline; defaults to `TaskGantt.Markers.Ui.Track.Box`. */
    onRender: (props: ITrackRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ITrackComponents}. */
export const TrackComponents: ITrackComponents = {
    onRender: props => <TrackBox {...props} />,
};
