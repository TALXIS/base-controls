import { DirectionalHint } from "@fluentui/react";
import { Callout, IUiCalloutRenderProps, toCalloutTarget } from "@ui";

/** A Fluent callout below and right of the pointer, without a beak. */
export const PreviewCallout = (props: IUiCalloutRenderProps) => <Callout target={toCalloutTarget(props.anchor)} className={props.className} directionalHint={DirectionalHint.bottomLeftEdge} isBeakVisible={false} gapSpace={8} onDismiss={() => props.onDismiss?.()}>{props.children}</Callout>;
