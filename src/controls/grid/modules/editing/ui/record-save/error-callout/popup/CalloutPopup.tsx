import { Callout, toCalloutTarget } from "@ui";
import type { IUiCalloutRenderProps } from "@ui";

/** A callout pointed at the indicator. */
export const CalloutPopup = (props: IUiCalloutRenderProps) => <Callout target={toCalloutTarget(props.anchor)} className={props.className} onDismiss={() => props.onDismiss?.()}>{props.children}</Callout>;
