import { TooltipHost } from "../../surfaces";
import type { IBarTitleRenderProps } from "../components";

/** The title in a span, shown whole in a tooltip. */
export const BarTitle = (props: IBarTitleRenderProps) => <TooltipHost content={props.text}><span className={props.className}>{props.text}</span></TooltipHost>;
