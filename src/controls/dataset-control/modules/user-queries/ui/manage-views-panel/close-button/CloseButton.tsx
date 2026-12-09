import { DefaultButton } from "@fluentui/react";
import type { ICloseButtonRenderProps } from "../components";

/** A Fluent default button. */
export const CloseButton = (props: ICloseButtonRenderProps) => <DefaultButton text={props.text} onClick={() => props.onClose()} />;
