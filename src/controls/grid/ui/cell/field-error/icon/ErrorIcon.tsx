import { Icon } from "@fluentui/react";
import { TooltipHost } from "@ui";
import type { IErrorIconRenderProps } from "../components";

/** An error icon with the message as its tooltip. */
export const ErrorIcon = (props: IErrorIconRenderProps) => <TooltipHost content={props.message} hostClassName={props.className}>
    <Icon iconName='StatusErrorFull' aria-label={props.message} />
    </TooltipHost>;
