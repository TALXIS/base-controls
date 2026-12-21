import { Label } from "@fluentui/react";
import { TooltipHost } from "@ui";
import type { ILabelTextRenderProps } from "../components";

/** The text in a label, with itself as its tooltip. */
export const LabelText = (props: ILabelTextRenderProps) => <Label className={props.className}><TooltipHost content={props.text}>{props.text}</TooltipHost></Label>;
