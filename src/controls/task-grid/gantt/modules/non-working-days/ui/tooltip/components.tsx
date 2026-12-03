import { DirectionalHint } from "@fluentui/react";
import { Callout, IUiCalloutRenderProps, toCalloutTarget } from "@ui";

/** A day the tooltip describes. */
export interface INonWorkingDaysUiTooltipDay {
    id: string;
    description: string;
}

/** What one day's description is handed. */
export interface INonWorkingDaysUiTooltipDescriptionRenderProps {
    /** The day the description belongs to. */
    day: INonWorkingDaysUiTooltipDay;
}

/** The replaceable pieces of a non-working day's tooltip. */
export interface INonWorkingDaysUiTooltipComponents {
    onRender: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** Holds the descriptions, inside the callout. */
    onRenderContainer: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderDescription: (props: INonWorkingDaysUiTooltipDescriptionRenderProps) => JSX.Element | null;
}

/** The defaults for {@link INonWorkingDaysUiTooltipComponents}. */
export const NonWorkingDaysUiTooltipComponents: INonWorkingDaysUiTooltipComponents = {
    onRender: props => <Callout target={toCalloutTarget(props.anchor)} className={props.className} directionalHint={DirectionalHint.bottomCenter} isBeakVisible={false} gapSpace={4} onDismiss={() => props.onDismiss?.()}>{props.children}</Callout>,
    onRenderContainer: props => <div {...props} />,
    onRenderDescription: props => <span>{props.day.description}</span>,
};
