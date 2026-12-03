import { DirectionalHint } from "@fluentui/react";
import { Callout, IUiCalloutRenderProps, toCalloutTarget } from "@ui";

/** The replaceable pieces of the tooltip's callout. */
export interface ITooltipUiCalloutComponents {
    onRender: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** Holds what the tooltip shows, inside the callout. */
    onRenderContainer: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link ITooltipUiCalloutComponents}. */
export const TooltipUiCalloutComponents: ITooltipUiCalloutComponents = {
    onRender: props => <Callout target={toCalloutTarget(props.anchor)} className={props.className} directionalHint={DirectionalHint.bottomLeftEdge} isBeakVisible={false} gapSpace={8} onDismiss={() => props.onDismiss?.()}>{props.children}</Callout>,
    onRenderContainer: props => <div {...props} />,
};
