import { TooltipHost } from "@ui";
import type { IChipRenderProps } from "../components";

/** The chip's text, cut off at its width, with its title as a tooltip. */
export const ChipLabel = (props: IChipRenderProps) => <TooltipHost hostClassName={props.className} content={props.title}>
    <span ref={props.measureRef} style={{ maxWidth: props.maxWidth }}>{props.text}</span>
</TooltipHost>;
