import { Checkbox } from "@fluentui/react";
import type { ICheckboxRenderProps } from "../components";

/** A Fluent checkbox. */
export const CheckboxInput = (props: ICheckboxRenderProps) => <Checkbox className={props.className} checked={props.checked} indeterminate={props.indeterminate} disabled={props.disabled} ariaLabel={props.ariaLabel} onChange={() => props.onToggle()} />;
