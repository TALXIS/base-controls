import { DefaultButton } from "@fluentui/react";
import type { IDismissButtonRenderProps } from "../components";

/** A button that clears the failure. */
export const DismissButton = (props: IDismissButtonRenderProps) => <DefaultButton text={props.text} onClick={() => props.onClear()} />;
