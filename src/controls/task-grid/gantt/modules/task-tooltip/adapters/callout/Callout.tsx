import { ReactNode } from "react";
import { ITooltipCalloutComponents } from "../../../../ui/tooltip/callout";
import { useTaskTooltip } from "../surface/context";
import { TaskGanttUi } from "../../../../ui";

export interface ICalloutProps {
    children?: ReactNode;
    components?: Partial<ITooltipCalloutComponents>;
}

/** The callout the tooltip is drawn in, next to the pointer. */
export const Callout = (props: ICalloutProps) => {
    const { target } = useTaskTooltip();
    return <TaskGanttUi.Tooltip.Callout target={target} components={props.components}>{props.children}</TaskGanttUi.Tooltip.Callout>;
};
