import { IconButton } from "@fluentui/react";
import type { ICollapseButtonRenderProps } from "../components";

/** An icon button that opens or closes a level. */
export const CollapseButton = (props: ICollapseButtonRenderProps) => <IconButton
    className={props.className}
    title={props.title}
    ariaLabel={props.title}
    disabled={props.disabled}
    iconProps={{ iconName: props.action === 'expand' ? 'Add' : 'Remove' }}
    onClick={() => props.onClick()} />;
