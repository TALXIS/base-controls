import { DirectionalHint } from "@fluentui/react";
import { Callout, IUiCalloutRenderProps, toCalloutTarget } from "@ui";

/** A Fluent callout centred below the target, without a beak. */
export const TooltipPopup = (props: IUiCalloutRenderProps) => <Callout target={toCalloutTarget(props.anchor)} className={props.className} directionalHint={DirectionalHint.bottomCenter} isBeakVisible={false} gapSpace={4} onDismiss={() => props.onDismiss?.()}>{props.children}</Callout>;
