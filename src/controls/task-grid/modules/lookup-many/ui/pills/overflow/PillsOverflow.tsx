import { Field, TooltipHost } from "@ui";
import type { IPillsOverflowRenderProps } from "../components";

/** A `+N` tag that lists the records it stands for when pointed at. */
export const PillsOverflow = (props: IPillsOverflowRenderProps) => props.list
    ? <TooltipHost closeDelay={300} content={props.list}><Field.OptionSet label={`+${props.count}`} className={props.className} /></TooltipHost>
    : <Field.OptionSet label={`+${props.count}`} className={props.className} />;
