import { TextField } from "@fields/text-field";
import type { IFilterTextRenderProps } from "../components";

/** The text as a text field that takes focus. */
export const FilterText = (props: IFilterTextRenderProps) => <TextField
    context={props.context}
    parameters={{ value: { raw: props.text }, AutoFocus: { raw: true } }}
    onNotifyOutputChanged={outputs => props.onChange(outputs.value ?? '')} />;
