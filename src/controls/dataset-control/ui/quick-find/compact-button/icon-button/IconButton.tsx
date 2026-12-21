import { IconButton as FluentIconButton } from "@fluentui/react";
import type { ICompactButtonRenderProps } from "../components";

/** A search icon button. */
export const IconButton = (props: ICompactButtonRenderProps) => <FluentIconButton className={props.className} iconProps={{ iconName: 'Search' }} title={props.text} ariaLabel={props.text} disabled={props.disabled} onClick={() => props.onExpand()} />;
