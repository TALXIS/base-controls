import { useMemo } from "react";
import { IUiCommand, useCompact } from "@ui";
import { ITaskGridUiSettingsMenuComponents, TaskGridUiSettingsMenuComponents } from "./components";
import { getTaskGridUiSettingsMenuStyles } from "./styles";

export interface ITaskGridUiSettingsMenuProps {
    /** The button's text, only its tooltip while the header is compact. */
    text: string;
    /** The toggles. */
    commands: IUiCommand[];
    disabled?: boolean;
    /** Called as the menu opens. */
    onMenuOpen?: () => void;
    components?: Partial<ITaskGridUiSettingsMenuComponents>;
}

/** A button opening a menu of toggles. */
export const TaskGridUiSettingsMenu = (props: ITaskGridUiSettingsMenuProps) => {
    const components = { ...TaskGridUiSettingsMenuComponents, ...props.components };
    const styles = useMemo(() => getTaskGridUiSettingsMenuStyles(), []);
    const isCompact = useCompact();

    return components.onRender({
        className: styles.settingsMenu,
        text: props.text,
        isCompact,
        commands: props.commands,
        disabled: props.disabled,
        onMenuOpen: props.onMenuOpen,
    });
};
