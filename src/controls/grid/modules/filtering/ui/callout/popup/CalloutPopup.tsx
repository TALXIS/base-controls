import { Callout, toCalloutTarget } from "@ui";
import type { IUiCalloutRenderProps } from "@ui";

/** A callout pointed at the column's header. */
export const CalloutPopup = (props: IUiCalloutRenderProps) => <Callout target={toCalloutTarget(props.anchor)} calloutWidth={230} className={props.className} onDismiss={() => props.onDismiss?.()}>{props.children}</Callout>;
