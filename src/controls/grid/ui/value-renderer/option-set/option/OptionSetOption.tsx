import { Field } from "@ui";
import type { IOptionSetOptionRenderProps } from "../OptionSet";

/** One option of a cell's set, as the tag every option is drawn as. */
export const OptionSetOption = (props: IOptionSetOptionRenderProps) => {
    return <Field.OptionSet label={props.option.label} color={props.option.color} />;
};
