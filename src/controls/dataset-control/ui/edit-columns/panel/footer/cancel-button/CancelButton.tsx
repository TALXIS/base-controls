import { DefaultButton } from "@fluentui/react";
import type { ICancelButtonRenderProps } from "../components";

/** A Fluent default button. */
export const CancelButton = (props: ICancelButtonRenderProps) => <DefaultButton text={props.text} onClick={() => props.onCancel()} />;
