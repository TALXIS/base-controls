import { IMarkerPinProps, MarkerPin } from "./pin";

/** The replaceable pieces of a pin. */
export interface IMarkerComponents {
    /** The box the map library anchors at its bottom centre. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The teardrop, given a `color` to change its fill; defaults to `Map.Ui.Marker.Pin`. */
    onRenderPin: (props: IMarkerPinProps) => JSX.Element | null;
    /** The white centre of the teardrop. */
    onRenderDot: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IMarkerComponents}. */
export const MarkerComponents: IMarkerComponents = {
    onRender: props => <div {...props} />,
    onRenderPin: props => <MarkerPin {...props} />,
    onRenderDot: props => <div {...props} />,
};
