import { IconButton } from "@fluentui/react";
import type { IToggleButtonRenderProps } from "../components";

/** A Fluent chevron icon button. */
export const ToggleButton = (props: IToggleButtonRenderProps) => <IconButton className={props.className} iconProps={{ iconName: 'ChevronDown' }} />;
