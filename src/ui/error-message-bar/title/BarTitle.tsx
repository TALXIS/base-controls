import { TooltipHost } from "../../surfaces";
import type { IBarTitleRenderProps } from "../components";

/** The title on one line, shown whole in a tooltip. */
export const BarTitle = (props: IBarTitleRenderProps) => <TooltipHost hostClassName={props.className} content={props.text}>{props.text}</TooltipHost>;
