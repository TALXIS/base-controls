import { CommandBarButton } from "@fluentui/react";
import { TooltipHost } from "@ui";
import type { IHeaderButtonRenderProps } from "../components";

/** A command bar button, only its icon with the text as a tooltip while compact. */
export const CommandButton = (props: IHeaderButtonRenderProps) => {
    //always wrapped, so the button is not remounted when it turns compact
    return <TooltipHost content={props.isCompact ? props.text : undefined} setAriaDescribedBy={false} hostClassName={props.className}>
        <CommandBarButton
            text={props.isCompact ? undefined : props.text}
            ariaLabel={props.text}
            iconProps={{ iconName: props.iconName }}
            disabled={props.disabled}
            onClick={() => props.onClick()} />
    </TooltipHost>;
};
