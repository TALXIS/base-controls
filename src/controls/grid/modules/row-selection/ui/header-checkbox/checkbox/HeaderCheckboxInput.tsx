import { Checkbox } from "@fluentui/react";
import type { IHeaderCheckboxRenderProps } from "../components";

/** A Fluent checkbox. */
export const HeaderCheckboxInput = (props: IHeaderCheckboxRenderProps) => <Checkbox className={props.className} checked={props.checked} indeterminate={props.indeterminate} disabled={props.disabled} ariaLabel={props.ariaLabel} onChange={() => props.onToggle()} />;
