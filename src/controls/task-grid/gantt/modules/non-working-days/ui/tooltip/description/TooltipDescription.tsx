import type { ITooltipDescriptionRenderProps } from "../components";

/** The day's description as text. */
export const TooltipDescription = (props: ITooltipDescriptionRenderProps) => <span>{props.day.description}</span>;
