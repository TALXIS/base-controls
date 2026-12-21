import { ContextualMenuItemType, ICommandBarItemProps, IContextualMenuItem, IContextualMenuProps, IPoint, Target } from "@fluentui/react";
import { IUiCalloutRenderProps, IUiCommand, IUiCommandGroup } from "./slots";

const toIconProps = (command: IUiCommand, imageIconClassName?: string) => command.iconUrl ? { imageProps: { src: command.iconUrl }, className: imageIconClassName } : command.iconName ? { iconName: command.iconName } : undefined;

/** Put on the Fluent item of a command marked `destructive`. */
export const DESTRUCTIVE_COMMAND_CLASS = 'is-destructive-command';

/**
 * A command as a Fluent menu item.
 * @param imageIconClassName Put on the icon of a command drawn from an `iconUrl`.
 */
export const toContextualMenuItem = (command: IUiCommand, imageIconClassName?: string): IContextualMenuItem => ({
    key: command.key,
    'data-id': command.key,
    text: command.text,
    secondaryText: command.secondaryText,
    title: command.title,
    iconProps: toIconProps(command, imageIconClassName),
    disabled: command.disabled,
    checked: command.checked,
    className: command.destructive ? DESTRUCTIVE_COMMAND_CLASS : undefined,
    subMenuProps: toSubMenuProps(command, imageIconClassName),
    onClick: command.onExecute && (event => command.onExecute!({ shiftKey: !!event?.shiftKey })),
});

const toSubMenuProps = (command: IUiCommand, imageIconClassName?: string): IContextualMenuProps | undefined => {
    if (command.onRenderMenu) {
        const onRenderMenu = command.onRenderMenu;
        return { items: [{ key: `${command.key}-menu`, onRender: (_, dismissMenu) => onRenderMenu({ onDismiss: () => dismissMenu(undefined, true) }) }] };
    }
    return command.commands && { items: command.commands.map(subCommand => toContextualMenuItem(subCommand, imageIconClassName)) };
};

/**
 * A command as a Fluent command bar item.
 * @param imageIconClassName Put on the icon of a command drawn from an `iconUrl`.
 */
export const toCommandBarItem = (command: IUiCommand, imageIconClassName?: string): ICommandBarItemProps => ({
    ...toContextualMenuItem(command, imageIconClassName),
    iconOnly: command.iconOnly,
    ariaLabel: command.iconOnly ? command.text : undefined,
});

/** Groups as Fluent menu items, a header and a section for each titled group. */
export const toGroupedContextualMenuItems = (groups: IUiCommandGroup[], getClassName?: (command: IUiCommand) => string | undefined): IContextualMenuItem[] => groups.filter(group => group.commands.length > 0).flatMap((group, index): IContextualMenuItem[] => {
    const items: IContextualMenuItem[] = group.commands.map(command => ({ ...toContextualMenuItem(command), className: getClassName?.(command) ?? (command.destructive ? DESTRUCTIVE_COMMAND_CLASS : undefined) }));
    if (group.title === undefined) {
        return index === 0 ? items : [{ key: `${group.key}-divider`, itemType: ContextualMenuItemType.Divider }, ...items];
    }
    return [
        { key: `${group.key}-header`, itemType: ContextualMenuItemType.Header, text: group.title, iconProps: group.iconName ? { iconName: group.iconName } : undefined },
        { key: `${group.key}-section`, itemType: ContextualMenuItemType.Section, sectionProps: { key: `${group.key}-section`, items } },
    ];
});

/** A callout's anchor as a Fluent target. */
export const toCalloutTarget = (anchor: IUiCalloutRenderProps['anchor']): Target => anchor instanceof HTMLElement || 'current' in anchor ? anchor : anchor as IPoint;
