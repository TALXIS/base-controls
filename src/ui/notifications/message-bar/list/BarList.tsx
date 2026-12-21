import { IUiCalloutRenderProps, toCalloutTarget } from "../../../slots";
import { Callout } from "../../../surfaces";

/** A callout under the anchor, as wide as it. */
export const BarList = (props: IUiCalloutRenderProps) => {
    const anchor = props.anchor;
    const width = 'current' in anchor ? anchor.current?.offsetWidth : undefined;
    return <Callout className={props.className} target={toCalloutTarget(anchor)} calloutWidth={width} isBeakVisible={false} gapSpace={0} onDismiss={props.onDismiss}>{props.children}</Callout>;
};
