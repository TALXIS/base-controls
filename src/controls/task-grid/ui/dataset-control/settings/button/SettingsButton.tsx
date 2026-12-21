import { useMemo } from "react";
import { CommandBarButton } from "@fluentui/react";
import { toContextualMenuItem, TooltipHost, useSurfaceMenuProps } from "@ui";
import type { IControlSettingsRenderProps } from "../components";

/** A settings button whose menu checks each toggle that is on. */
export const SettingsButton = (props: IControlSettingsRenderProps) => {
    const items = useMemo(() => props.commands.map(command => ({ ...toContextualMenuItem(command), canCheck: true })), [props.commands]);
    const menuProps = useSurfaceMenuProps({ items });
    //always wrapped, so the button is not remounted when it turns compact
    return <TooltipHost content={props.isCompact ? props.text : undefined} setAriaDescribedBy={false} hostClassName={props.className}>
        <CommandBarButton
            text={props.isCompact ? undefined : props.text}
            ariaLabel={props.text}
            iconProps={{ iconName: 'Settings' }}
            menuProps={menuProps}
            onMenuClick={() => props.onMenuOpen?.()}
            disabled={props.disabled} />
    </TooltipHost>;
};
