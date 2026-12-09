import { useMemo } from "react";
import { CommandBarButton } from "@fluentui/react";
import { IUiCommand, toContextualMenuItem, TooltipHost, useSurfaceMenuProps } from "@ui";

/** What the settings menu is handed. */
export interface ITaskGridUiSettingsMenuRenderProps {
    className: string;
    text: string;
    /** Whether only the icon is drawn, with the text as a tooltip. */
    isCompact: boolean;
    /** The toggles, each `checked` while it is on. */
    commands: IUiCommand[];
    disabled?: boolean;
    onMenuOpen?: () => void;
}

/** The replaceable pieces of the settings menu. */
export interface ITaskGridUiSettingsMenuComponents {
    onRender: (props: ITaskGridUiSettingsMenuRenderProps) => JSX.Element | null;
}

const SettingsMenuButton = (props: ITaskGridUiSettingsMenuRenderProps) => {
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

/** The defaults for {@link ITaskGridUiSettingsMenuComponents}. */
export const TaskGridUiSettingsMenuComponents: ITaskGridUiSettingsMenuComponents = {
    onRender: props => <SettingsMenuButton {...props} />,
};
