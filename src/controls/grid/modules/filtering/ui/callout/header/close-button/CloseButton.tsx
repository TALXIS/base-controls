import { IconButton } from "@fluentui/react";
import type { ICloseButtonRenderProps } from "../components";

/** A close icon button. */
export const CloseButton = (props: ICloseButtonRenderProps) => <IconButton className={props.className} iconProps={{ iconName: 'ChromeClose' }} onClick={() => props.onClose()} />;
