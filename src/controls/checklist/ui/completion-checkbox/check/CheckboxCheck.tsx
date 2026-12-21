import { Check } from "@fluentui/react";
import type { ICheckboxCheckRenderProps } from "../components";

/** A Fluent check. */
export const CheckboxCheck = (props: ICheckboxCheckRenderProps) => <Check className={props.className} checked={props.checked} />;
