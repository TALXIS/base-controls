import { Callout, IUiCalloutRenderProps, toCalloutTarget } from "@ui";

/** A Fluent callout pointing at the anchor. */
export const CalloutPopup = (props: IUiCalloutRenderProps) => <Callout target={toCalloutTarget(props.anchor)} className={props.className} onDismiss={() => props.onDismiss?.()}>{props.children}</Callout>;
