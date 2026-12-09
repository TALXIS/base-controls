import type { ITrackRenderProps } from "../components";

/** A box starting under the scale. */
export const TrackBox = (props: ITrackRenderProps) => <div className={props.className} style={{ top: props.scaleHeight }}>{props.children}</div>;
