import { useMemo } from "react";
import { CommandBarButton } from "@fluentui/react";
import { useSurfaceMenuProps } from "../surfaces";
import { IUiMenuButtonRenderProps, toGroupedContextualMenuItems } from "../slots";

/** Put on the menu's command that `selectedKey` names. */
export const SELECTED_COMMAND_CLASS = 'is-selected-command';

/** A command bar button opening a menu of grouped commands. */
export const MenuButton = (props: IUiMenuButtonRenderProps) => {
    const { groups, selectedKey } = props;
    const items = useMemo(() => toGroupedContextualMenuItems(groups, command => command.key === selectedKey ? SELECTED_COMMAND_CLASS : undefined), [groups, selectedKey]);
    const menuProps = useSurfaceMenuProps({ items, className: props.menuClassName });
    return <CommandBarButton
        className={props.className}
        text={props.isCompact ? undefined : props.text}
        title={props.title}
        ariaLabel={props.text}
        iconProps={props.iconName ? { iconName: props.iconName } : undefined}
        menuProps={menuProps}
        onMenuClick={() => props.onMenuOpen?.()}
        disabled={props.disabled} />;
};
