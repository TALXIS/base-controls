import type { IUiCalloutRenderProps } from "@ui";
import { CalloutPopup } from "./popup";

/** The replaceable pieces of the tooltip's callout. */
export interface ITooltipCalloutComponents {
    /** Defaults to `TaskGantt.Ui.Tooltip.Callout.Popup`. */
    onRender: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** Holds what the tooltip shows, inside the callout. */
    onRenderContainer: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link ITooltipCalloutComponents}. */
export const TooltipCalloutComponents: ITooltipCalloutComponents = {
    onRender: props => <CalloutPopup {...props} />,
    onRenderContainer: props => <div {...props} />,
};
