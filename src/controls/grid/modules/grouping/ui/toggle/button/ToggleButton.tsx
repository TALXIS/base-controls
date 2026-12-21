import { IconButton } from "@fluentui/react";
import type { IToggleButtonRenderProps } from "../components";

/** A chevron icon button. */
export const ToggleButton = (props: IToggleButtonRenderProps) => <IconButton
    className={props.className}
    iconProps={{ iconName: props.isExpanded ? 'ChevronDown' : 'ChevronRight' }}
    ariaLabel={props.text}
    title={props.text}
    aria-expanded={props.isExpanded}
    onClick={() => props.onToggle()} />;
