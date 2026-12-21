import { PrimaryButton } from "@fluentui/react";
import type { ISaveButtonRenderProps } from "../components";

/** A Fluent primary button. */
export const SaveButton = (props: ISaveButtonRenderProps) => <PrimaryButton text={props.text} disabled={props.disabled} onClick={() => props.onSave()} />;
