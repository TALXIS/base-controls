import { ReactNode, useMemo } from "react";
import { TrackComponents, ITrackComponents } from "./components";
import { getTrackStyles } from "./styles";
import { TrackBox } from "./box";

export interface ITrackProps {
    scaleHeight: number;
    /** The line. */
    children?: ReactNode;
    components?: Partial<ITrackComponents>;
}

const TrackRoot = (props: ITrackProps) => {
    const components = { ...TrackComponents, ...props.components };
    const styles = useMemo(() => getTrackStyles(), []);

    return components.onRender({ className: styles.track, scaleHeight: props.scaleHeight, children: props.children });
};

/** The part of a column below the scale, where the line runs. */
export const Track = Object.assign(TrackRoot, {
    /** A box starting under the scale. */
    Box: TrackBox,
});
