import { DefaultButton } from "@fluentui/react";
import type { IFilterClearButtonRenderProps } from "../components";

/** A default button that clears what the filter compares with. */
export const ClearButton = (props: IFilterClearButtonRenderProps) => <DefaultButton text={props.text} disabled={props.disabled} onClick={() => props.onClear()} />;
