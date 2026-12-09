import { Icon } from "@fluentui/react";
import { TooltipHost } from "@ui";
import type { ILockIconRenderProps } from "../components";

/** A lock icon with the reason as its tooltip. */
export const LockGlyph = (props: ILockIconRenderProps) => <TooltipHost content={props.message} hostClassName={props.className}>
    <Icon iconName='Lock' aria-label={props.message} />
    </TooltipHost>;
