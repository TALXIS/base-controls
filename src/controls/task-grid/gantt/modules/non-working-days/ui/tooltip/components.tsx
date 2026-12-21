import type { IUiCalloutRenderProps } from "@ui";
import { TooltipPopup } from "./popup";
import { TooltipDescription } from "./description";

/** A day the tooltip describes. */
export interface ITooltipDay {
    id: string;
    description: string;
}

/** What one day's description is handed. */
export interface ITooltipDescriptionRenderProps {
    /** The day the description belongs to. */
    day: ITooltipDay;
}

/** The replaceable pieces of a non-working day's tooltip. */
export interface ITooltipComponents {
    /** Defaults to `TaskGantt.NonWorkingDays.Ui.Tooltip.Popup`. */
    onRender: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** Holds the descriptions, inside the callout. */
    onRenderContainer: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `TaskGantt.NonWorkingDays.Ui.Tooltip.Description`. */
    onRenderDescription: (props: ITooltipDescriptionRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ITooltipComponents}. */
export const TooltipComponents: ITooltipComponents = {
    onRender: props => <TooltipPopup {...props} />,
    onRenderContainer: props => <div {...props} />,
    onRenderDescription: props => <TooltipDescription {...props} />,
};
