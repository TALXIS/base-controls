import { TooltipHost } from "@ui";
import type { ISelectorOptionRenderProps } from "../components";

/** The option's text, with its tooltip on hover. */
export const SelectorOption = <TOption,>(props: ISelectorOptionRenderProps<TOption>) => <TooltipHost content={props.tooltip}><div className={props.className}>{props.text}</div></TooltipHost>;
